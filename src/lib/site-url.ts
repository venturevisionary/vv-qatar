import { siteConfig } from "@/data/site";

/** Prefer explicit env on VPS; fall back to branded website URL. */
export function getSiteUrl() {
  const fromEnv =
    process.env.SITE_URL?.trim() ||
    process.env.AUTH_URL?.trim() ||
    process.env.NEXTAUTH_URL?.trim();

  if (fromEnv) {
    return fromEnv.replace(/\/$/, "");
  }

  if (process.env.NODE_ENV !== "production") {
    const port = process.env.PORT || "3000";
    return `http://localhost:${port}`;
  }

  return siteConfig.website.replace(/\/$/, "");
}
