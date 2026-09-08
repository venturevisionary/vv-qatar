import { siteConfig } from "@/data/site";

export function getSiteUrl() {
  if (process.env.NODE_ENV !== "production") {
    const port = process.env.PORT || "3000";
    return `http://localhost:${port}`;
  }

  return siteConfig.website.replace(/\/$/, "");
}
