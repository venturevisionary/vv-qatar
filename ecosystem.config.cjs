/**
 * PM2 process file for VPS.
 *
 *   pm2 start ecosystem.config.cjs
 *   pm2 reload vvqatar --update-env
 */
const path = require("path");
const fs = require("fs");

// Load `.env` into process.env so PM2 children inherit secrets.
try {
  require("dotenv").config({ path: path.join(__dirname, ".env") });
} catch {
  // dotenv may be nested under prisma on first boot; parse manually as fallback.
  const envPath = path.join(__dirname, ".env");
  if (fs.existsSync(envPath)) {
    for (const line of fs.readFileSync(envPath, "utf8").split(/\r?\n/)) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith("#")) continue;
      const eq = trimmed.indexOf("=");
      if (eq === -1) continue;
      const key = trimmed.slice(0, eq).trim();
      let value = trimmed.slice(eq + 1).trim();
      if (
        (value.startsWith('"') && value.endsWith('"')) ||
        (value.startsWith("'") && value.endsWith("'"))
      ) {
        value = value.slice(1, -1);
      }
      if (!(key in process.env)) process.env[key] = value;
    }
  }
}

module.exports = {
  apps: [
    {
      name: "vvqatar",
      cwd: path.join(__dirname, ".next", "standalone"),
      script: "server.js",
      instances: 1,
      exec_mode: "fork",
      autorestart: true,
      max_memory_restart: "1G",
      env: {
        NODE_ENV: "production",
        PORT: process.env.PORT || "3000",
        HOSTNAME: process.env.HOSTNAME || "0.0.0.0",
        DATABASE_URL: process.env.DATABASE_URL,
        AUTH_SECRET: process.env.AUTH_SECRET,
        NEXTAUTH_SECRET: process.env.NEXTAUTH_SECRET || process.env.AUTH_SECRET,
        AUTH_URL: process.env.AUTH_URL || process.env.SITE_URL,
        NEXTAUTH_URL: process.env.NEXTAUTH_URL || process.env.SITE_URL,
        SITE_URL: process.env.SITE_URL,
        ADMIN_MASTER_KEY: process.env.ADMIN_MASTER_KEY,
        IMGBB_API_KEY: process.env.IMGBB_API_KEY,
        CAL_COM_BOOKING_URL: process.env.CAL_COM_BOOKING_URL,
        CAL_COM_API_KEY: process.env.CAL_COM_API_KEY,
      },
      error_file: path.join(__dirname, "logs", "pm2-error.log"),
      out_file: path.join(__dirname, "logs", "pm2-out.log"),
      merge_logs: true,
      time: true,
    },
  ],
};
