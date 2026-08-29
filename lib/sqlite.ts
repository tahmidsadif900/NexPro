import fs from 'fs';
import path from 'path';
import initSqlJs, { Database } from 'sql.js';

/**
 * Self-contained SQLite engine built on sql.js (SQLite compiled to WebAssembly).
 *
 * Why this instead of a database server?
 *  - Zero external services: no Postgres/MySQL/Mongo to install, rent or configure.
 *  - Zero native binaries: the engine is a WASM file that ships inside the
 *    npm package, so `npm install` works on any OS / any CPU (linux, mac, win).
 *  - The whole database lives in a single file (data/petmedicare.db) that you
 *    can copy, back up, or delete to start fresh.
 *
 * The file is re-read on process start and written back after every change.
 */

const DATA_DIR = process.env.DB_DIR || path.join(process.cwd(), 'data');
const DB_PATH = process.env.DB_PATH || path.join(DATA_DIR, 'petmedicare.db');

const SCHEMA = `
CREATE TABLE IF NOT EXISTS User (
  id TEXT PRIMARY KEY,
  name TEXT,
  email TEXT NOT NULL UNIQUE,
  emailVerified TEXT,
  image TEXT,
  passwordHash TEXT,
  phoneNumber TEXT UNIQUE,
  role TEXT NOT NULL DEFAULT 'CUSTOMER',
  isVerified INTEGER NOT NULL DEFAULT 0,
  createdAt TEXT NOT NULL,
  updatedAt TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS Account (
  id TEXT PRIMARY KEY,
  userId TEXT NOT NULL,
  type TEXT NOT NULL,
  provider TEXT NOT NULL,
  providerAccountId TEXT NOT NULL,
  refresh_token TEXT,
  access_token TEXT,
  expires_at INTEGER,
  token_type TEXT,
  scope TEXT,
  id_token TEXT,
  session_state TEXT,
  UNIQUE(provider, providerAccountId)
);

CREATE TABLE IF NOT EXISTS Session (
  id TEXT PRIMARY KEY,
  sessionToken TEXT NOT NULL UNIQUE,
  userId TEXT NOT NULL,
  expires TEXT NOT NULL,
  createdAt TEXT NOT NULL,
  updatedAt TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS VerificationToken (
  identifier TEXT NOT NULL,
  token TEXT NOT NULL UNIQUE,
  expires TEXT NOT NULL,
  UNIQUE(identifier, token)
);

CREATE TABLE IF NOT EXISTS PasswordResetToken (
  id TEXT PRIMARY KEY,
  email TEXT NOT NULL,
  token TEXT NOT NULL UNIQUE,
  expires TEXT NOT NULL,
  createdAt TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS Product (
  id TEXT PRIMARY KEY,
  data TEXT NOT NULL,
  updatedAt TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS Orders (
  id TEXT PRIMARY KEY,
  orderNumber TEXT NOT NULL UNIQUE,
  trackingNumber TEXT NOT NULL UNIQUE,
  total REAL NOT NULL,
  orderStatus TEXT NOT NULL DEFAULT 'placed',
  paymentStatus TEXT NOT NULL DEFAULT 'pending',
  createdAt TEXT NOT NULL,
  data TEXT NOT NULL,
  userId TEXT
);

CREATE TABLE IF NOT EXISTS RxRecord (
  id TEXT PRIMARY KEY,
  data TEXT NOT NULL,
  updatedAt TEXT NOT NULL
);
`;

let dbInstance: Database | null = null;
let initPromise: Promise<Database> | null = null;

export function getDbPath(): string {
  return DB_PATH;
}

/** Write the in-memory database to disk (synchronous, full snapshot). */
export function persistDb(): void {
  if (!dbInstance) return;
  try {
    const snapshot = dbInstance.export();
    const tmp = `${DB_PATH}.tmp`;
    fs.mkdirSync(path.dirname(DB_PATH), { recursive: true });
    fs.writeFileSync(tmp, Buffer.from(snapshot));
    fs.renameSync(tmp, DB_PATH);
  } catch (err) {
    console.error('[sqlite] Failed to persist database:', (err as Error)?.message);
  }
}

export async function getSqlite(): Promise<Database> {
  if (dbInstance) return dbInstance;
  if (!initPromise) {
    initPromise = (async () => {
      const SQL = await initSqlJs();
      fs.mkdirSync(path.dirname(DB_PATH), { recursive: true });

      if (fs.existsSync(DB_PATH)) {
        const raw = fs.readFileSync(DB_PATH);
        dbInstance = new SQL.Database(new Uint8Array(raw));
      } else {
        dbInstance = new SQL.Database();
      }

      dbInstance.exec(SCHEMA);
      persistDb();
      return dbInstance;
    })();
  }
  return initPromise;
}

export type { Database };
