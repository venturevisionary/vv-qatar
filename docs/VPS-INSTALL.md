# VPS install guide — Venture Visionary (full site)

Production build verified locally (`npm run build` OK).  
This guide is for a **brand-new Ubuntu 22.04 / 24.04** VPS.

---

## What you need before starting

| Item | Example |
|------|---------|
| VPS IP | `203.0.113.10` |
| Root / sudo SSH access | `ssh root@IP` |
| Domain pointed to VPS | `A` record → VPS IP (`www` + apex) |
| Database | Local Postgres **or** existing Supabase `DATABASE_URL` |
| Secrets | Auth secret, admin password, ImgBB key, Cal.com URL |

---

## Architecture (simple & stable)

```
Internet → Nginx (80/443 + SSL) → PM2 → Next.js standalone (:3000)
                                      ↘ Postgres (local or Supabase)
```

---

## Step 1 — First login

```bash
ssh root@YOUR_VPS_IP
```

Update hostname (optional):

```bash
hostnamectl set-hostname vvqatar
```

---

## Step 2 — Bootstrap server (Node, Nginx, Postgres, PM2, firewall)

From your laptop, upload the repo first **or** clone after git is installed.

**Easiest path — run bootstrap after cloning:**

```bash
# On VPS as root
apt-get update -y && apt-get install -y git
git clone YOUR_GIT_URL /var/www/vvqatar
cd /var/www/vvqatar
bash scripts/vps-bootstrap.sh
```

Or upload project with SCP/SFTP to `/var/www/vvqatar`, then:

```bash
cd /var/www/vvqatar
bash scripts/vps-bootstrap.sh
```

Bootstrap installs:

- Node.js 22  
- PM2  
- Nginx + Certbot  
- PostgreSQL  
- UFW firewall (SSH + HTTP/HTTPS)  
- App user `deploy` + folder `/var/www/vvqatar`

---

## Step 3 — Database

### Option A — Postgres on the same VPS

```bash
sudo -u postgres psql <<'SQL'
CREATE USER vvqatar WITH PASSWORD 'STRONG_DB_PASSWORD';
CREATE DATABASE vvqatar OWNER vvqatar;
GRANT ALL PRIVILEGES ON DATABASE vvqatar TO vvqatar;
\c vvqatar
GRANT ALL ON SCHEMA public TO vvqatar;
SQL
```

Then in `.env`:

```env
DATABASE_URL="postgresql://vvqatar:STRONG_DB_PASSWORD@127.0.0.1:5432/vvqatar?schema=public"
```

### Option B — Keep existing Supabase DB (recommended if data already migrated)

Use the **transaction pooler** URI (port `6543`) in `.env` as `DATABASE_URL`.

---

## Step 4 — Create production `.env`

```bash
cd /var/www/vvqatar
cp .env.production.example .env
nano .env
```

**Required values:**

```env
DATABASE_URL=...
AUTH_SECRET=...          # openssl rand -base64 48
NEXTAUTH_SECRET=...      # can match AUTH_SECRET
SITE_URL=https://www.vvqatar.com
AUTH_URL=https://www.vvqatar.com
NEXTAUTH_URL=https://www.vvqatar.com
ADMIN_SEED_EMAIL=admin@vvqatar.com
ADMIN_SEED_PASSWORD=...  # strong password
ADMIN_MASTER_KEY=...     # min 8 chars
IMGBB_API_KEY=...
CAL_COM_BOOKING_URL=https://cal.com/USERNAME/EVENT
NODE_ENV=production
PORT=3000
HOSTNAME=0.0.0.0
```

Generate secrets:

```bash
openssl rand -base64 48
```

Lock file permissions:

```bash
chmod 600 .env
chown deploy:deploy .env
```

---

## Step 5 — Deploy app (build + PM2)

As `deploy` user (or root if that owns the folder):

```bash
cd /var/www/vvqatar
chown -R deploy:deploy /var/www/vvqatar
su - deploy
cd /var/www/vvqatar
bash scripts/vps-deploy.sh
```

This script:

1. `npm ci`  
2. `prisma generate` + `prisma db push` (schema sync — no migration folder required)  
3. `npm run build`  
4. Copies `public` + static assets into Next **standalone** bundle  
5. Starts / reloads **PM2** app `vvqatar`

Check:

```bash
pm2 status
curl -I http://127.0.0.1:3000
```

Optional first-time seed (only if DB is empty and you want default content/admin):

```bash
cd /var/www/vvqatar
set -a && source .env && set +a
npm run prisma:seed
```

---

## Step 6 — Nginx reverse proxy

```bash
sudo cp /var/www/vvqatar/deploy/nginx-vvqatar.conf /etc/nginx/sites-available/vvqatar
sudo ln -sf /etc/nginx/sites-available/vvqatar /etc/nginx/sites-enabled/vvqatar
sudo rm -f /etc/nginx/sites-enabled/default
sudo nginx -t
sudo systemctl reload nginx
```

Edit `server_name` in the conf if your domain differs.

---

## Step 7 — SSL (HTTPS)

DNS must already point to this VPS.

```bash
sudo certbot --nginx -d www.vvqatar.com -d vvqatar.com
```

Follow prompts. Certbot renews automatically.

Confirm `.env` URLs use `https://` and restart:

```bash
cd /var/www/vvqatar
pm2 reload vvqatar --update-env
```

---

## Step 8 — PM2 startup on reboot

```bash
sudo env PATH=$PATH:/usr/bin pm2 startup systemd -u deploy --hp /home/deploy
su - deploy -c "pm2 save"
```

---

## Day-2 updates (new code)

```bash
cd /var/www/vvqatar
git pull          # or upload new files
bash scripts/vps-deploy.sh
```

---

## Admin after go-live

| Task | Where |
|------|--------|
| Login | `https://www.vvqatar.com/admin/login` |
| Tracking pixels / GTM | Admin → **Tracking & Pixels** |
| Site SEO | Admin → **Site SEO** |
| About team photos | Admin → **About Team** |
| Sitemap | `https://www.vvqatar.com/sitemap.xml` |

---

## Troubleshooting

| Symptom | Fix |
|---------|-----|
| `502 Bad Gateway` | `pm2 status` — app down? `pm2 logs vvqatar` |
| Auth / login loop | `AUTH_URL` / `NEXTAUTH_URL` must be exact public HTTPS URL |
| DB connection errors | Check `DATABASE_URL`, Postgres running, firewall |
| Images not loading | ImgBB key + `next.config` remote hosts already include `i.ibb.co` |
| Build fails on VPS | Need Node 20+ (bootstrap uses 22), enough RAM (≥2GB recommended) |
| Prisma seed fails | Only run when DB empty; or create admin via `/admin/create` + master key |

Logs:

```bash
pm2 logs vvqatar
tail -f /var/www/vvqatar/logs/pm2-error.log
sudo tail -f /var/log/nginx/error.log
```

---

## Checklist (no errors)

- [ ] `npm run build` succeeds (already verified in repo)  
- [ ] `.env` complete on server  
- [ ] `prisma db push` OK  
- [ ] `pm2 status` → `vvqatar` **online**  
- [ ] `curl -I http://127.0.0.1:3000` → `200`  
- [ ] Nginx + Certbot HTTPS OK  
- [ ] `/admin/login` works  
- [ ] `/sitemap.xml` loads  
- [ ] Contact Visa/Business forms submit  

---

## File map added for VPS

| Path | Purpose |
|------|---------|
| `docs/VPS-INSTALL.md` | This guide |
| `.env.production.example` | Production env template |
| `scripts/vps-bootstrap.sh` | New server packages |
| `scripts/vps-deploy.sh` | Build + PM2 restart |
| `ecosystem.config.cjs` | PM2 config |
| `deploy/nginx-vvqatar.conf` | Nginx site config |
