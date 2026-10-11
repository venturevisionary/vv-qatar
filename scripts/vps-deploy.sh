#!/usr/bin/env bash
# ============================================================
# Deploy / rebuild the app on the VPS (run from project root)
#
#   cd /var/www/vvqatar
#   bash scripts/vps-deploy.sh
# ============================================================
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "${ROOT}"

if [[ ! -f .env ]]; then
  echo "ERROR: .env missing. Copy .env.production.example → .env and fill values."
  exit 1
fi

# Export env for Prisma / Next build
set -a
# shellcheck disable=SC1091
source .env
set +a

echo "==> Installing dependencies"
if [[ -f package-lock.json ]]; then
  npm ci
else
  npm install
fi

echo "==> Prisma generate + sync schema"
npx prisma generate
npx prisma db push

echo "==> Production build"
npm run build

echo "==> Preparing standalone server bundle"
mkdir -p .next/standalone/.next
rm -rf .next/standalone/public
cp -r public .next/standalone/public
cp -r .next/static .next/standalone/.next/static
# Ensure runtime can read .env from project root (symlink into standalone)
ln -sfn "${ROOT}/.env" .next/standalone/.env

mkdir -p logs

echo "==> (Re)starting PM2"
if pm2 describe vvqatar >/dev/null 2>&1; then
  pm2 reload ecosystem.config.cjs --update-env
else
  pm2 start ecosystem.config.cjs
fi
pm2 save

echo ""
echo "Deploy OK."
pm2 status
echo "Health check: curl -I http://127.0.0.1:3000"
