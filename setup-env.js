const fs = require('fs');
const path = require('path');

const envLocalPath = path.join(__dirname, '.env.local');
const envPath = path.join(__dirname, '.env');

/**
 * Ensures .env / .env.local exist with the required keys.
 *
 * PetMediCare Pro is 100% self-contained — the database is an embedded
 * SQLite file (data/petmedicare.db), so no DATABASE_URL is needed.
 * Any extra keys a buyer adds (Resend, OAuth, DB_PATH...) are preserved.
 */
function normalizeEnv(content) {
  const lines = String(content)
    .split('\n')
    .map((l) => l.trim())
    .filter((l) => l && !l.startsWith('#'));

  const keep = lines.filter(
    (l) =>
      !l.startsWith('AUTH_SECRET=') &&
      !l.startsWith('NEXTAUTH_URL=') &&
      !l.startsWith('DATABASE_URL=') // legacy — embedded SQLite needs none
  );

  const out = [];
  if (!keep.some((l) => l.startsWith('AUTH_SECRET='))) {
    out.push('AUTH_SECRET="petmedicare_jwt_secret_2026_key"');
  }
  if (!keep.some((l) => l.startsWith('NEXTAUTH_URL='))) {
    out.push('NEXTAUTH_URL="http://localhost:3000"');
  }
  out.push(...keep);

  return out.join('\n') + '\n';
}

function fixEnv() {
  let content = '';
  if (fs.existsSync(envLocalPath)) {
    content = fs.readFileSync(envLocalPath, 'utf8');
  } else if (fs.existsSync(envPath)) {
    content = fs.readFileSync(envPath, 'utf8');
  }

  const finalContent = normalizeEnv(content);
  fs.writeFileSync(envLocalPath, finalContent);
  fs.writeFileSync(envPath, finalContent);

  console.log('✅ Environment configuration synced (.env and .env.local).');
  console.log('   Storage: embedded SQLite (data/petmedicare.db). No external services required.');
}

fixEnv();
