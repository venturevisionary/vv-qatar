import type { BlogArticle } from "@/data/blog";

/** Brand pillars for News / Blog — matches Services positioning. */
export type BlogPillarId = "visa" | "business";

export const BLOG_PILLARS: {
  id: BlogPillarId;
  label: string;
  shortLabel: string;
  description: string;
  param: string;
}[] = [
  {
    id: "visa",
    label: "Visa Consultancy",
    shortLabel: "Visa",
    description:
      "Study, visit, work, and migration briefings for Qatar-based applicants.",
    param: "visa",
  },
  {
    id: "business",
    label: "Business Consultancy",
    shortLabel: "Business",
    description:
      "Company setup, PRO, licensing, and corporate growth notes from Doha.",
    param: "business",
  },
];

export type BlogFilterId = "all" | BlogPillarId | string;

const LEGACY_TO_PILLAR: Record<string, BlogPillarId> = {
  "visa consultancy": "visa",
  visa: "visa",
  "study abroad": "visa",
  "visit visa": "visa",
  migration: "visa",
  "travel briefing": "visa",
  "business visa": "visa",
  "visa guide": "visa",
  "business consultancy": "business",
  business: "business",
  "company setup": "business",
  "business setup": "business",
  corporate: "business",
  pro: "business",
};

export function getBlogPillar(category?: string | null): BlogPillarId | null {
  if (!category) return null;
  const key = category.trim().toLowerCase();
  return LEGACY_TO_PILLAR[key] ?? null;
}

export function paramToBlogFilter(value?: string | null): BlogFilterId {
  if (!value) return "all";
  const normalized = decodeURIComponent(value).trim().toLowerCase();
  if (normalized === "all" || normalized === "") return "all";
  const pillar = BLOG_PILLARS.find(
    (item) =>
      item.param === normalized ||
      item.id === normalized ||
      item.label.toLowerCase() === normalized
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
    { id: "all" as const, label: "All" },
    ...BLOG_PILLARS.map((pillar) => ({
      id: pillar.id,
      label: pillar.label,
    })),
    ...customCategoriesFromArticles(articles).map((name) => ({
      id: name.toLowerCase().replace(/\s+/g, "-"),
      label: name,
    })),
  ];
}
