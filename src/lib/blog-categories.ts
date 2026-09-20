import type { BlogArticle } from "@/data/blog";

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

const LEGACY_PILLAR_SLUGS: Record<BlogPillarId, string[]> = {
  visa: ["visa-blog", "visa-consultancy", "visa"],
  business: ["business-blog", "business-consultancy", "business"],
};

export function getBlogPillar(category?: string | null): BlogPillarId | null {
  if (!category) return null;
  const key = category.trim().toLowerCase();
  return LEGACY_TO_PILLAR[key] ?? null;
}

/** Canonical display name stored in BlogCategory (Visa Blog / Business Blog / custom). */
export function normalizeBlogCategoryName(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return "";
  const pillar = getBlogPillar(trimmed);
  if (pillar) return pillarLabel(pillar);
  return trimmed;
}

export function blogCategorySlug(name: string): string {
  const pillar = getBlogPillar(name);
  if (pillar === "visa") return "visa-blog";
  if (pillar === "business") return "business-blog";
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
    return articles.filter((article) => getBlogPillar(article.category) === filter);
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
    if (getBlogPillar(article.category)) continue;
    const name = article.category.trim();
    if (!name || seen.has(name.toLowerCase())) continue;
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
