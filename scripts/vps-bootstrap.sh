#!/usr/bin/env bash
# ============================================================
# Run ONCE on a brand-new Ubuntu 22.04 / 24.04 VPS as root
# (or with sudo). Installs Node 22, Postgres, Nginx, PM2, Certbot.
#
#   curl -fsSL ... | bash
#   OR:  sudo bash scripts/vps-bootstrap.sh
# ============================================================
set -euo pipefail

APP_USER="${APP_USER:-deploy}"
APP_DIR="${APP_DIR:-/var/www/vvqatar}"
NODE_MAJOR="${NODE_MAJOR:-22}"

export DEBIAN_FRONTEND=noninteractive

echo "==> Updating system packages"
apt-get update -y
apt-get upgrade -y
apt-get install -y curl git ufw build-essential ca-certificates gnupg

echo "==> Creating app user: ${APP_USER}"
if ! id -u "${APP_USER}" >/dev/null 2>&1; then
  adduser --disabled-password --gecos "" "${APP_USER}"
fi
usermod -aG sudo "${APP_USER}" || true

echo "==> Installing Node.js ${NODE_MAJOR}.x"
curl -fsSL "https://deb.nodesource.com/setup_${NODE_MAJOR}.x" | bash -
apt-get install -y nodejs
node -v
npm -v

echo "==> Installing PM2 globally"
npm install -g pm2

echo "==> Installing Nginx + Certbot"
apt-get install -y nginx certbot python3-certbot-nginx

echo "==> Installing PostgreSQL"
apt-get install -y postgresql postgresql-contrib
systemctl enable --now postgresql

echo "==> Firewall (OpenSSH + HTTP/HTTPS)"
ufw allow OpenSSH
ufw allow 'Nginx Full'
ufw --force enable || true

echo "==> App directory ${APP_DIR}"
mkdir -p "${APP_DIR}"
mkdir -p "${APP_DIR}/logs"
chown -R "${APP_USER}:${APP_USER}" "${APP_DIR}"

echo ""
echo "Bootstrap complete."
echo "Next:"
echo "  1) Switch to ${APP_USER}:  su - ${APP_USER}"
echo "  2) Clone / upload the project into ${APP_DIR}"
echo "  3) Follow docs/VPS-INSTALL.md from the 'Deploy app' section"
echo ""
