# VPS-এ ফুল সাইট ইন্সটল (বাংলা সারাংশ)

পুরো ধাপ ইংরেজিতে: [`VPS-INSTALL.md`](./VPS-INSTALL.md)

## এক নজরে

1. নতুন Ubuntu VPS-এ SSH  
2. প্রজেক্ট `/var/www/vvqatar`-এ ক্লোন/আপলোড  
3. `bash scripts/vps-bootstrap.sh` → Node, Nginx, Postgres, PM2  
4. `.env.production.example` কপি করে `.env` বানাও (ডোমেইন + DB + secrets)  
5. `bash scripts/vps-deploy.sh` → build + PM2  
6. Nginx কনফিগ + `certbot` দিয়ে HTTPS  
7. `https://www.vvqatar.com` ও `/admin/login` চেক  

## গুরুত্বপূর্ণ

- প্রোডাকশন বিল্ড লোকালে পাস করেছে (`npm run build`)  
- Sitemap: `/sitemap.xml`  
- Pixel/GTM: Admin → **Tracking & Pixels**  
- পুরনো Supabase DB রাখতে চাইলে সেই `DATABASE_URL`ই `.env`-এ দাও  
- নতুন VPS-এ নিজের Postgres চাইলে গাইডের Option A ফলো করো  

## আপডেট করতে

```bash
cd /var/www/vvqatar
git pull
bash scripts/vps-deploy.sh
```
