const fs = require('fs');
const path = require('path');

const envLocalPath = path.join(__dirname, '.env.local');
const envPath = path.join(__dirname, '.env');

function fixEnv() {
  let content = '';

  if (fs.existsSync(envLocalPath)) {
    content = fs.readFileSync(envLocalPath, 'utf8').trim();
  } else if (fs.existsSync(envPath)) {
    content = fs.readFileSync(envPath, 'utf8').trim();
  }

  if (content && !content.includes('DATABASE_URL=')) {
    // User pasted raw connection string
    content = `DATABASE_URL="${content}"\nAUTH_SECRET="petmedicare_jwt_secret_2026_key"\nNEXTAUTH_URL="http://localhost:3000"\n`;
  } else if (!content) {
    content = `DATABASE_URL="postgresql://user:pass@localhost:5432/petmeds?schema=public"\nAUTH_SECRET="petmedicare_jwt_secret_2026_key"\nNEXTAUTH_URL="http://localhost:3000"\n`;
  }

  if (!content.includes('AUTH_SECRET=')) {
    content += `\nAUTH_SECRET="petmedicare_jwt_secret_2026_key"\nNEXTAUTH_URL="http://localhost:3000"\n`;
  }

  fs.writeFileSync(envLocalPath, content);
  fs.writeFileSync(envPath, content);

  console.log('✅ Environment configuration successfully synced and formatted (.env and .env.local).');
}

fixEnv();
