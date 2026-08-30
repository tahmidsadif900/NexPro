#!/usr/bin/env bash
# ============================================================================
# PetMediCare Pro — ONE-COMMAND LAUNCHER
#
#   ./start.sh
#
# Does everything from a fresh machine:
#   1. Installs dependencies          (npm install)
#   2. Syncs environment config       (AUTH_SECRET etc.)
#   3. Builds the production app      (next build)
#   4. Starts the live store          (next start on 0.0.0.0:3000)
#
# The database (data/petmedicare.db) is created and seeded automatically on
# the first request — no database software, no configuration, no cloud.
# ============================================================================
set -e
cd "$(dirname "$0")"

if ! command -v node >/dev/null 2>&1; then
  echo "❌ Node.js (>= 18) is required. Install it from https://nodejs.org and re-run."
  exit 1
fi

echo "📦 [1/4] Installing dependencies..."
npm install --no-audit --no-fund

echo "⚙️  [2/4] Syncing environment config..."
node setup-env.js

if [ ! -d ".next" ]; then
  echo "🔨 [3/4] Building production app..."
  npm run build
else
  echo "🔨 [3/4] Existing build found — skipping (delete .next to force rebuild)"
fi

echo "🚀 [4/4] Starting PetMediCare Pro on http://0.0.0.0:3000"
echo "   Admin console: http://localhost:3000/admin"
echo "   Admin login:   admin@petmedicare.pro / Admin@123  (change before going live!)"
exec npm run start
