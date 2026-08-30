import bcrypt from 'bcryptjs';
import { db } from './db';
import { INITIAL_PRODUCTS } from './data/initialProducts';
import { DEMO_ORDER, DEMO_PRESCRIPTION, SEED_USERS } from './data/demoRecords';

/**
 * First-run seeding.
 *
 * - Idempotent: only seeds when the catalog table is empty.
 * - Self-healing: safe to call from any API route or server action.
 * - Concurrency-safe: one in-flight seed promise per process.
 *
 * Seeded data:
 *  1. Full medicine catalog (lib/data/initialProducts.ts)
 *  2. One demo order + one demo prescription (admin console feels alive)
 *  3. Demo accounts:
 *       Admin:    admin@petmedicare.pro    / Admin@123
 *       Customer: customer@petmedicare.pro / Customer@123
 */

let seedPromise: Promise<void> | null = null;

export function seedIfEmpty(): Promise<void> {
  if (!seedPromise) {
    seedPromise = runSeed({ reset: false })
      .then(() => undefined)
      .catch((err) => {
        // If seeding fails (e.g. DB not pushed yet), reset so the next
        // request can retry, and swallow — API routes fall back to static
        // demo data so the storefront never breaks.
        seedPromise = null;
        console.warn('[seed] Auto-seed skipped:', (err as Error)?.message || err);
      });
  }
  return seedPromise;
}

export async function runSeed(options?: { reset?: boolean }): Promise<void> {
  const reset = options?.reset || false;

  if (reset) {
    await (db as any).order.deleteMany({});
    await (db as any).product.deleteMany({});
    await (db as any).rxRecord.deleteMany({});
  } else {
    const count = await (db as any).product.count();
    if (count > 0) return;
  }

  // 1. Catalog ---------------------------------------------------------
  const productRows = INITIAL_PRODUCTS.map((p) => ({
    id: p.id,
    data: JSON.stringify(p)
  }));
  await (db as any).product.createMany({ data: productRows });

  // 2. Demo order -------------------------------------------------------
  const existingOrder = await (db as any).order.findUnique({ where: { id: DEMO_ORDER.id } });
  if (!existingOrder) {
    await (db as any).order.create({
      data: {
        id: DEMO_ORDER.id,
        orderNumber: DEMO_ORDER.orderNumber,
        trackingNumber: DEMO_ORDER.trackingNumber,
        total: DEMO_ORDER.total,
        orderStatus: DEMO_ORDER.orderStatus,
        paymentStatus: DEMO_ORDER.paymentStatus,
        createdAt: new Date(DEMO_ORDER.createdAt),
        data: JSON.stringify(DEMO_ORDER)
      }
    });
  }

  // 3. Demo prescription -------------------------------------------------
  const existingRx = await (db as any).rxRecord.findUnique({ where: { id: DEMO_PRESCRIPTION.id } });
  if (!existingRx) {
    await (db as any).rxRecord.create({
      data: {
        id: DEMO_PRESCRIPTION.id,
        data: JSON.stringify(DEMO_PRESCRIPTION)
      }
    });
  }

  // 4. Demo accounts -----------------------------------------------------
  for (const seedUser of SEED_USERS) {
    const existing = await (db as any).user.findUnique({ where: { email: seedUser.email } });
    if (existing) continue;
    const passwordHash = await bcrypt.hash(seedUser.password, 10);
    await (db as any).user.create({
      data: {
        name: seedUser.name,
        email: seedUser.email,
        passwordHash,
        role: seedUser.role,
        phoneNumber: seedUser.phoneNumber,
        isVerified: true,
        emailVerified: new Date()
      }
    });
  }

  console.log('[seed] Database seeded: catalog, demo order, demo Rx and demo accounts.');
}
