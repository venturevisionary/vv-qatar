import type { BlogArticle } from "@/data/blog";
import {
  businessServiceCategories,
  businessServices,
} from "@/data/business-services";
import { visaCategories } from "@/data/visa-types";

/** Blog / Insights pillars — not service “consultancy” labels. */
export type BlogPillarId = "visa" | "business";

export const BLOG_PILLARS: {
  id: BlogPillarId;
  label: string;
  shortLabel: string;
  chipLabel: string;
  description: string;
  param: string;
  /** Canonical DB slug for this pillar */
  slug: string;
}[] = [
  {
    id: "visa",
    label: "Visa Blog",
    shortLabel: "Visa",
    chipLabel: "Visa Blog",
    description:
      "Study, visit, work, and migration briefings for Qatar-based readers.",
    param: "visa",
    slug: "visa-blog",
  },
  {
    id: "business",
    label: "Business Blog",
    shortLabel: "Business",
    chipLabel: "Business Blog",
    description:
      "Company setup, PRO, licensing, and growth notes from our Doha desk.",
    param: "business",
    slug: "business-blog",
  },
];

export type BlogFilterId = "all" | BlogPillarId | string;

const VISA_TOPIC_KEYS = new Set(
  visaCategories.map((item) => item.title.trim().toLowerCase())
);

const BUSINESS_TOPIC_KEYS = new Set([
  ...businessServiceCategories.map((item) => item.label.trim().toLowerCase()),
  ...businessServices.map((item) => item.title.trim().toLowerCase()),
]);

const LEGACY_TO_PILLAR: Record<string, BlogPillarId> = {
  "visa consultancy": "visa",
  "visa blog": "visa",
  "visa insights": "visa",
  visa: "visa",
  "study abroad": "visa",
  "visit visa": "visa",
  migration: "visa",
  "travel briefing": "visa",
  "business visa": "visa",
  "visa guide": "visa",
  "business consultancy": "business",
  "business blog": "business",
  "business insights": "business",
  business: "business",
  "company setup": "business",
  "business setup": "business",
  corporate: "business",
  pro: "business",
};

for (const title of VISA_TOPIC_KEYS) {
  LEGACY_TO_PILLAR[title] = "visa";
}
for (const title of BUSINESS_TOPIC_KEYS) {
  LEGACY_TO_PILLAR[title] = "business";
}

const LEGACY_PILLAR_SLUGS: Record<BlogPillarId, string[]> = {
  visa: ["visa-blog", "visa-consultancy", "visa"],
  business: ["business-blog", "business-consultancy", "business"],
};

export function getBlogPillar(category?: string | null): BlogPillarId | null {
  if (!category) return null;
  const key = category.trim().toLowerCase();
  if (LEGACY_TO_PILLAR[key]) return LEGACY_TO_PILLAR[key];
  if (VISA_TOPIC_KEYS.has(key)) return "visa";
  if (BUSINESS_TOPIC_KEYS.has(key)) return "business";
  return null;
}

export function isVisaBlogTopic(category?: string | null) {
  if (!category) return false;
  return VISA_TOPIC_KEYS.has(category.trim().toLowerCase());
}

export function isBusinessBlogTopic(category?: string | null) {
  if (!category) return false;
  return BUSINESS_TOPIC_KEYS.has(category.trim().toLowerCase());
}

/** Canonical display name — keep specific visa/service topics as-is. */
export function normalizeBlogCategoryName(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return "";
  const key = trimmed.toLowerCase();

  const visa = visaCategories.find((item) => item.title.toLowerCase() === key);
  if (visa) return visa.title;

  const service = businessServices.find(
    (item) => item.title.toLowerCase() === key
  );
  if (service) return service.title;

  const group = businessServiceCategories.find(
    (item) => item.label.toLowerCase() === key
  );
  if (group) return group.label;

  if (
    key === "visa blog" ||
    key === "visa" ||
    key === "visa consultancy" ||
    key === "visa insights"
  ) {
    return pillarLabel("visa");
  }
  if (
    key === "business blog" ||
    key === "business" ||
    key === "business consultancy" ||
    key === "business insights"
  ) {
    return pillarLabel("business");
  }

  return trimmed;
}

export function blogCategorySlug(name: string): string {
  const key = name.trim().toLowerCase();
  if (
    key === "visa blog" ||
    key === "visa" ||
    key === "visa consultancy" ||
    key === "visa insights"
  ) {
    return "visa-blog";
  }
  if (
    key === "business blog" ||
    key === "business" ||
    key === "business consultancy" ||
    key === "business insights"
  ) {
    return "business-blog";
  }
  return (
    name
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") || "category"
  );
}

export function legacySlugsForPillar(pillar: BlogPillarId) {
  return LEGACY_PILLAR_SLUGS[pillar];
}

/** True when a post has a real cover — empty/null must not show a default image. */
export function hasBlogCoverImage(image?: string | null) {
  return Boolean(image && image.trim());
}

export function paramToBlogFilter(value?: string | null): BlogFilterId {
  if (!value) return "all";
  const normalized = decodeURIComponent(value).trim().toLowerCase();
  if (normalized === "all" || normalized === "") return "all";
  const pillar = BLOG_PILLARS.find(
    (item) =>
      item.param === normalized ||
      item.id === normalized ||
      item.label.toLowerCase() === normalized ||
      item.chipLabel.toLowerCase() === normalized ||
      item.slug === normalized
  );
  if (pillar) return pillar.id;
  return normalized;
}

export function blogHrefForCategory(filter?: BlogFilterId | null) {
  if (!filter || filter === "all") return "/blog";
  return `/blog?category=${encodeURIComponent(filter)}`;
}

export function pillarLabel(id: BlogPillarId) {
  return BLOG_PILLARS.find((item) => item.id === id)?.label ?? id;
}

export function filterArticlesByPillar(
  articles: BlogArticle[],
  filter: BlogFilterId
) {
  if (filter === "all") return articles;
  if (filter === "visa" || filter === "business") {
    return articles.filter(
      (article) => getBlogPillar(article.category) === filter
    );
  }
  const needle = String(filter).toLowerCase().replace(/\s+/g, "-");
  return articles.filter((article) => {
    const name = article.category.trim().toLowerCase();
    const slug = name.replace(/\s+/g, "-");
    return name === String(filter).toLowerCase() || slug === needle;
  });
}

export function articlesForPillar(
  articles: BlogArticle[],
  pillar: BlogPillarId,
  limit = 6
) {
  return filterArticlesByPillar(articles, pillar).slice(0, limit);
}

export function customCategoriesFromArticles(articles: BlogArticle[]) {
  const seen = new Set<string>();
  const customs: string[] = [];
  for (const article of articles) {
    const name = article.category.trim();
    if (!name) continue;
    // Visa pathways + business services belong to desks — not custom chips.
    if (getBlogPillar(name)) continue;
    if (seen.has(name.toLowerCase())) continue;
    seen.add(name.toLowerCase());
    customs.push(name);
  }
  return customs.sort((a, b) => a.localeCompare(b));
}

export function blogFilterChips(articles: BlogArticle[] = []) {
  return [
    { id: "all" as const, label: "All Insights", kind: "all" as const },
    ...BLOG_PILLARS.map((pillar) => ({
      id: pillar.id,
      label: pillar.chipLabel,
      kind: pillar.id,
    })),
    ...customCategoriesFromArticles(articles).map((name) => ({
      id: name.toLowerCase().replace(/\s+/g, "-"),
      label: name,
      kind: "custom" as const,
    })),
  ];
}
