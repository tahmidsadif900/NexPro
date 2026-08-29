/**
 * CLI seeding:  npm run seed              (idempotent)
 *               npm run seed -- --reset   (wipes catalog/orders/Rx and reseeds)
 *
 * The SQLite database file is created automatically on first use
 * (data/petmedicare.db) — no separate "db push" step is needed.
 */
import { runSeed } from '../lib/seed';

async function main() {
  const reset = process.argv.includes('--reset');
  await runSeed({ reset });
  console.log('✅ Database ready.');
  console.log('   Admin:    admin@petmedicare.pro    / Admin@123');
  console.log('   Customer: customer@petmedicare.pro / Customer@123');
}

main().catch((err) => {
  console.error('❌ Seed failed:', err);
  process.exit(1);
});
