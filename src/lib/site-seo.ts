import { siteConfig } from "@/data/site";
import { META_DESC_MAX, SEO_TITLE_MAX } from "@/lib/seo-copy";

export const SITE_SEO_SETTING_KEY = "siteSeo";

export type SiteSeoConfig = {
  /** Browser / SERP default title (without brand suffix) */
  defaultTitle: string;
  /** Meta description for the homepage / site default */
  metaDescription: string;
  /** Comma-separated or array of keywords */
  keywords: string[];
  /** Absolute or site-relative OG image path */
  ogImage: string;
  /** Organization / sameAs social URLs for JSON-LD */
  linkedInUrl: string;
  /** Extra sameAs URLs */
  sameAs: string[];
};

export const DEFAULT_SITE_SEO: SiteSeoConfig = {
  defaultTitle: `${siteConfig.name} — Visa & Business Consultancy in Qatar`,
  metaDescription: siteConfig.description.slice(0, META_DESC_MAX),
  keywords: [
    "visa consultancy Qatar",
    "business consultancy Qatar",
    "company formation Qatar",
    "Venture Visionary",
    "study visa",
    "visit visa",
    "immigration Doha",
    "QFC company setup",
  ],
  ogImage: "/og.png",
  linkedInUrl: "https://www.linkedin.com/company/venture-visionary-50/",
  sameAs: [],
};

function asString(value: unknown, fallback = "") {
  return typeof value === "string" ? value.trim() : fallback;
}

function asKeywords(value: unknown, fallback: string[]): string[] {
  if (Array.isArray(value)) {
    return value
      .filter((item): item is string => typeof item === "string")
      .map((item) => item.trim())
      .filter(Boolean);
  }
  if (typeof value === "string") {
    return value
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);
  }
  return fallback;
}

function asSameAs(value: unknown, fallback: string[]): string[] {
  if (!Array.isArray(value)) return fallback;
  return value
    .filter((item): item is string => typeof item === "string")
    .map((item) => item.trim())
    .filter((item) => /^https?:\/\//i.test(item));
}

export function parseSiteSeo(value: unknown): SiteSeoConfig {
  if (!value || typeof value !== "object") return { ...DEFAULT_SITE_SEO };

  const row = value as Record<string, unknown>;
  const defaultTitle =
    asString(row.defaultTitle, DEFAULT_SITE_SEO.defaultTitle).slice(0, SEO_TITLE_MAX + 40) ||
    DEFAULT_SITE_SEO.defaultTitle;
  const metaDescription =
    asString(row.metaDescription, DEFAULT_SITE_SEO.metaDescription).slice(0, 320) ||
    DEFAULT_SITE_SEO.metaDescription;

  return {
    defaultTitle,
    metaDescription,
    keywords: asKeywords(row.keywords, DEFAULT_SITE_SEO.keywords),
    ogImage: asString(row.ogImage, DEFAULT_SITE_SEO.ogImage) || DEFAULT_SITE_SEO.ogImage,
    linkedInUrl:
      asString(row.linkedInUrl, DEFAULT_SITE_SEO.linkedInUrl) ||
      DEFAULT_SITE_SEO.linkedInUrl,
    sameAs: asSameAs(row.sameAs, DEFAULT_SITE_SEO.sameAs),
  };
}

export function buildOrganizationJsonLd(seo: SiteSeoConfig) {
  const sameAs = [
    seo.linkedInUrl,
    ...seo.sameAs,
  ].filter((url, index, list) => url && list.indexOf(url) === index);

  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    url: siteConfig.website,
    logo: `${siteConfig.website}${siteConfig.brandLogo.startsWith("/") ? "" : "/"}${siteConfig.brandLogo}`,
    email: siteConfig.contactEmail,
    telephone: siteConfig.phoneNumber,
    sameAs,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Doha",
      addressCountry: "QA",
      streetAddress: siteConfig.location,
    },
  };
}
