import { getSqlite, persistDb, Database } from './sqlite';

/**
 * Embedded database client with a Prisma-style query surface.
 *
 * The rest of the codebase (NextAuth adapter, server actions, API routes,
 * seeder) uses the familiar `db.model.findUnique / create / update / ...`
 * shape. This module implements that shape on top of sql.js (SQLite WASM),
 * so the app is 100% self-contained: no database server, no native binaries,
 * nothing tied to one owner's cloud account.
 *
 * Behavioral notes vs. real Prisma:
 *  - findUnique returns null instead of throwing when the row is missing
 *    (callers in this codebase all rely on the null result).
 *  - delete / update of a missing row throws { code: 'P2025' } exactly like
 *    Prisma, which NextAuth's PrismaAdapter relies on.
 */

// ---------------------------------------------------------------------------
// Small helpers
// ---------------------------------------------------------------------------

function cuid(): string {
  const dt = Date.now().toString(36);
  let rnd = '';
  for (let i = 0; i < 16; i++) {
    rnd += '0123456789abcdefghijklmnopqrstuvwxyz'[Math.floor(Math.random() * 36)];
  }
  return `c${dt}${rnd}`;
}

const nowIso = () => new Date().toISOString();

function toIso(v: any): any {
  if (v instanceof Date) return v.toISOString();
  return v;
}

function stripUndefined(obj: any): any {
  const out: any = {};
  for (const key in obj) {
    if (obj[key] !== undefined) out[key] = obj[key];
  }
  return out;
}

class P2025 extends Error {
  code = 'P2025';
  meta: any;
  constructor(message: string, meta?: any) {
    super(message);
    this.name = 'P2025';
    this.meta = meta;
  }
}

class P2002 extends Error {
  code = 'P2002';
  meta: any;
  constructor(message: string, meta?: any) {
    super(message);
    this.name = 'P2002';
    this.meta = meta;
  }
}

// ---------------------------------------------------------------------------
// Model configuration
// ---------------------------------------------------------------------------

interface ModelConfig {
  table: string;
  idField?: string;
  columns: string[];
  booleans?: string[];
  compound?: Record<string, [string, string]>;
  defaults?: (clean: any) => any;
}

const CONFIG: Record<string, ModelConfig> = {
  user: {
    table: 'User',
    idField: 'id',
    columns: ['id', 'name', 'email', 'emailVerified', 'image', 'passwordHash', 'phoneNumber', 'role', 'isVerified', 'createdAt', 'updatedAt'],
    booleans: ['isVerified'],
    defaults: () => ({ role: 'CUSTOMER', isVerified: false, createdAt: nowIso(), updatedAt: nowIso() }),
  },
  account: {
    table: 'Account',
    idField: 'id',
    columns: ['id', 'userId', 'type', 'provider', 'providerAccountId', 'refresh_token', 'access_token', 'expires_at', 'token_type', 'scope', 'id_token', 'session_state'],
    compound: { provider_providerAccountId: ['provider', 'providerAccountId'] },
    defaults: () => ({}),
  },
  session: {
    table: 'Session',
    idField: 'id',
    columns: ['id', 'sessionToken', 'userId', 'expires', 'createdAt', 'updatedAt'],
    defaults: () => ({ createdAt: nowIso(), updatedAt: nowIso() }),
  },
  verificationToken: {
    table: 'VerificationToken',
    columns: ['identifier', 'token', 'expires'],
    compound: { identifier_token: ['identifier', 'token'] },
    defaults: () => ({}),
  },
  passwordResetToken: {
    table: 'PasswordResetToken',
    idField: 'id',
    columns: ['id', 'email', 'token', 'expires', 'createdAt'],
    defaults: () => ({ createdAt: nowIso() }),
  },
  product: {
    table: 'Product',
    idField: 'id',
    columns: ['id', 'data', 'updatedAt'],
    defaults: () => ({ updatedAt: nowIso() }),
  },
  order: {
    table: 'Orders',
    idField: 'id',
    columns: ['id', 'orderNumber', 'trackingNumber', 'total', 'orderStatus', 'paymentStatus', 'createdAt', 'data', 'userId'],
    defaults: (clean: any) => ({
      orderStatus: 'placed',
      paymentStatus: 'pending',
      createdAt: clean.createdAt ? toIso(clean.createdAt) : nowIso(),
      data: ''
    }),
  },
  rxRecord: {
    table: 'RxRecord',
    idField: 'id',
    columns: ['id', 'data', 'updatedAt'],
    defaults: () => ({ updatedAt: nowIso() }),
  }
};

// ---------------------------------------------------------------------------
// SQL helpers
// ---------------------------------------------------------------------------

function queryAll(db: Database, sql: string, params: any[] = []): Record<string, any>[] {
  const stmt = db.prepare(sql);
  try {
    if (params.length) stmt.bind(params);
    const rows: Record<string, any>[] = [];
    while (stmt.step()) rows.push(stmt.getAsObject());
    return rows;
  } finally {
    stmt.free();
  }
}

function queryGet(db: Database, sql: string, params: any[] = []): Record<string, any> | null {
  const rows = queryAll(db, sql, params);
  return rows.length ? rows[0] : null;
}

function run(db: Database, sql: string, params: any[] = []): { changes: number } {
  db.run(sql, params);
  return { changes: db.getRowsModified() };
}

function mapRow(row: Record<string, any>, cfg: ModelConfig): any {
  const out: any = {};
  for (const key of Object.keys(row)) {
    if (cfg.booleans?.includes(key)) out[key] = !!row[key];
    else out[key] = row[key] ?? null;
  }
  return out;
}

function buildWhere(where: any, cfg: ModelConfig): { sql: string; params: any[] } {
  const parts: string[] = [];
  const params: any[] = [];
  if (!where) return { sql: '', params };

  for (const [key, value] of Object.entries(where)) {
    if (value === undefined) continue;

    // Nested relation filter: where: { accounts: { some: {...} } }
    if (value && typeof value === 'object' && 'some' in value) {
      const relTable = key === 'accounts' ? 'Account' : key === 'sessions' ? 'Session' : null;
      if (!relTable) continue;
      const sub = buildWhere(value.some, { table: relTable, columns: [], compound: undefined, defaults: undefined, booleans: undefined, idField: undefined });
      if (!sub.sql) continue;
      parts.push(`EXISTS (SELECT 1 FROM "${relTable}" r WHERE r."userId" = "${cfg.table}".id AND ${sub.sql})`);
      params.push(...sub.params);
      continue;
    }

    // Compound unique: where: { provider_providerAccountId: { provider, providerAccountId } }
    if (cfg.compound && cfg.compound[key]) {
      const [c1, c2] = cfg.compound[key];
      parts.push(`"${c1}" = ? AND "${c2}" = ?`);
      params.push((value as any)[c1], (value as any)[c2]);
      continue;
    }

    // Plain scalar
    if (value === null) parts.push(`"${key}" IS NULL`);
    else {
      parts.push(`"${key}" = ?`);
      params.push(toIso(value));
    }
  }

  return { sql: parts.join(' AND '), params };
}

// ---------------------------------------------------------------------------
// Model client factory
// ---------------------------------------------------------------------------

function makeModel(name: string) {
  const cfg = CONFIG[name];

  const selectSql = (where: any, limit?: number) => {
    const { sql, params } = buildWhere(where, cfg);
    return {
      sql: `SELECT * FROM "${cfg.table}"${sql ? ` WHERE ${sql}` : ''}${limit ? ` LIMIT ${limit}` : ''}`,
      params
    };
  };

  const fetchOne = async (where: any, include?: any) => {
    const db = await getSqlite();
    const { sql, params } = selectSql(where, 1);
    const row = queryGet(db, sql, params);
    if (!row) return null;
    const obj = mapRow(row, cfg);
    if (include?.accounts && obj.id) {
      const accRows = queryAll(db, `SELECT * FROM "Account" WHERE "userId" = ?`, [obj.id]);
      obj.accounts = accRows.map(r => mapRow(r, CONFIG.account));
    }
    if (include?.user && obj.userId) {
      const uRow = queryGet(db, `SELECT * FROM "User" WHERE "id" = ?`, [obj.userId]);
      if (uRow) obj.user = mapRow(uRow, CONFIG.user);
    }
    return obj;
  };

  const insertRow = (db: Database, clean: any) => {
    const merged: any = { ...(cfg.defaults ? cfg.defaults(clean) : {}) };
    for (const [k, v] of Object.entries(clean)) {
      if (v === undefined) continue;
      if (k === 'accounts' || k === 'sessions') continue; // nested handled by caller
      merged[k] = toIso(v);
    }
    if (cfg.idField && !merged[cfg.idField]) merged[cfg.idField] = cuid();

    const cols = cfg.columns.filter(c => merged[c] !== undefined);
    const values = cols.map(c => merged[c]);
    try {
      run(db, `INSERT INTO "${cfg.table}" (${cols.map(c => `"${c}"`).join(', ')}) VALUES (${cols.map(() => '?').join(', ')})`, values);
    } catch (e: any) {
      if (String(e?.message || '').includes('UNIQUE')) {
        throw new P2002(`Unique constraint failed: ${cfg.table}`, { target: cols });
      }
      throw e;
    }
    persistDb();
    return merged;
  };

  const insertNested = (db: Database, parent: any, data: any) => {
    const nestedAccounts = data?.accounts?.create;
    if (nestedAccounts) {
      for (const a of Array.isArray(nestedAccounts) ? nestedAccounts : [nestedAccounts]) {
        const clean = stripUndefined(a);
        clean.userId = parent.id;
        if (!clean.id) clean.id = cuid();
        const cols = CONFIG.account.columns.filter(c => clean[c] !== undefined);
        run(db, `INSERT INTO "Account" (${cols.map(c => `"${c}"`).join(', ')}) VALUES (${cols.map(() => '?').join(', ')})`, cols.map(c => toIso(clean[c])));
      }
    }
    const nestedSessions = data?.sessions?.create;
    if (nestedSessions) {
      for (const s of Array.isArray(nestedSessions) ? nestedSessions : [nestedSessions]) {
        const clean = stripUndefined(s);
        clean.userId = parent.id;
        if (!clean.id) clean.id = cuid();
        const cols = CONFIG.session.columns.filter(c => clean[c] !== undefined);
        run(db, `INSERT INTO "Session" (${cols.map(c => `"${c}"`).join(', ')}) VALUES (${cols.map(() => '?').join(', ')})`, cols.map(c => toIso(clean[c])));
      }
    }
    persistDb();
  };

  return {
    // ----- reads -----
    async findUnique(args: any = {}) {
      return fetchOne(args.where, args.include);
    },

    async findFirst(args: any = {}) {
      return fetchOne(args.where, args.include);
    },

    async findMany(args: any = {}) {
      const db = await getSqlite();
      let { sql, params } = selectSql(args.where);
      if (args.orderBy) {
        const [field, dir] = Object.entries(args.orderBy)[0] || [];
        if (field) sql += ` ORDER BY "${field}" ${String(dir).toUpperCase() === 'DESC' ? 'DESC' : 'ASC'}`;
      }
      if (args.limit) sql += ` LIMIT ${Number(args.limit)}`;
      return queryAll(db, sql, params).map(r => mapRow(r, cfg));
    },

    async count(args: any = {}) {
      const db = await getSqlite();
      const { sql: wSql, params } = buildWhere(args.where, cfg);
      const row = queryGet(db, `SELECT COUNT(*) AS c FROM "${cfg.table}"${wSql ? ` WHERE ${wSql}` : ''}`, params);
      return Number(row?.c || 0);
    },

    // ----- writes -----
    async create(args: any) {
      const db = await getSqlite();
      const clean = stripUndefined(args.data || {});
      const merged = insertRow(db, clean);
      insertNested(db, merged, args.data || {});
      if (cfg.idField) {
        return fetchOne({ [cfg.idField]: merged[cfg.idField] });
      }
      // verificationToken: no surrogate id — return the stored columns
      const { sql, params } = selectSql({ token: merged.token, identifier: merged.identifier });
      const row = queryGet(db, sql, params);
      return row ? mapRow(row, cfg) : mapRow(merged, cfg);
    },

    async createMany(args: any) {
      const db = await getSqlite();
      const rows = Array.isArray(args.data) ? args.data : [args.data];
      for (const row of rows) {
        insertRow(db, stripUndefined(row || {}));
      }
      persistDb();
      return { count: rows.length };
    },

    async update(args: any) {
      const existing = await fetchOne(args.where);
      if (!existing) {
        throw new P2025(`Record to update not found in "${cfg.table}"`, { table: cfg.table });
      }
      const db = await getSqlite();
      const data = stripUndefined(args.data || {});
      const cols = cfg.columns.filter(c => data[c] !== undefined);
      if (cols.length) {
        const values = cols.map(c => toIso(data[c]));
        const whereSql = `"${cfg.idField || 'id'}" = ?`;
        run(db, `UPDATE "${cfg.table}" SET ${cols.map(c => `"${c}" = ?`).join(', ')} WHERE ${whereSql}`, [...values, existing[cfg.idField || 'id']]);
        persistDb();
      }
      insertNested(db, existing, data);
      return fetchOne(args.where);
    },

    async upsert(args: any) {
      const existing = await fetchOne(args.where);
      if (existing) {
        return this.update({ where: args.where, data: args.update ?? {} });
      }
      return this.create({ data: args.create });
    },

    async delete(args: any) {
      const existing = await fetchOne(args.where);
      if (!existing) {
        throw new P2025(`Record to delete does not exist in "${cfg.table}"`, { table: cfg.table });
      }
      const db = await getSqlite();
      const { sql: wSql, params: wParams } = buildWhere(args.where, cfg);
      run(db, `DELETE FROM "${cfg.table}"${wSql ? ` WHERE ${wSql}` : ''}`, wParams);
      persistDb();
      return existing;
    },

    async deleteMany(args: any = {}) {
      const db = await getSqlite();
      const { sql, params } = buildWhere(args.where, cfg);
      const res = run(db, `DELETE FROM "${cfg.table}"${sql ? ` WHERE ${sql}` : ''}`, params);
      persistDb();
      return { count: res.changes };
    }
  };
}

// ---------------------------------------------------------------------------
// Assemble the client
// ---------------------------------------------------------------------------

function makeDb() {
  return {
    user: makeModel('user'),
    account: makeModel('account'),
    session: makeModel('session'),
    verificationToken: makeModel('verificationToken'),
    passwordResetToken: makeModel('passwordResetToken'),
    product: makeModel('product'),
    order: makeModel('order'),
    rxRecord: makeModel('rxRecord'),
    // WebAuthn passkeys are not part of this product surface
    authenticator: {
      create: async () => { throw new Error('WebAuthn is not enabled in this deployment.'); },
      findUnique: async () => null,
      findMany: async () => [],
      update: async () => { throw new Error('WebAuthn is not enabled in this deployment.'); }
    }
  };
}

declare global {
  // eslint-disable-next-line no-var
  var pmDbGlobal: any | undefined;
}

const client = globalThis.pmDbGlobal ?? makeDb();
globalThis.pmDbGlobal = client;

export const db: any = client;
export default db;
