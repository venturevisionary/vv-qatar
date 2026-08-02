export type BlogArticle = {
  title: string;
  slug: string;
  category: string;
  excerpt: string;
  image: string;
  region: string;
  readTime: string;
  publishedAt: string;
};

export const blogArticles: BlogArticle[] = [
  {
    title: "UK student visa files that stand out from Qatar",
    slug: "stronger-student-visa-file-from-qatar",
    category: "Study Abroad",
    excerpt:
      "A clear financial plan, course fit narrative, and embassy-ready document order can transform a student application.",
    image:
      "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=1400&q=85",
    region: "United Kingdom",
    readTime: "6 min",
    publishedAt: "2026-07-18",
  },
  {
    title: "Visitor visa mistakes that quietly delay approvals",
    slug: "visitor-visa-mistakes-that-delay-approvals",
    category: "Visit Visa",
    excerpt:
      "Weak travel intent, incomplete itineraries, and inconsistent bank evidence are still the most common blockers.",
    image:
      "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1400&q=85",
    region: "Global",
    readTime: "5 min",
    publishedAt: "2026-07-12",
  },
  {
    title: "What skilled migration applicants should prepare early",
    slug: "skilled-migration-documents-to-prepare-early",
    category: "Migration",
    excerpt:
      "Skills assessment, employment evidence, and English readiness should start months before the main filing window.",
    image:
      "https://images.unsplash.com/photo-1523482580672-f109ba8cb9be?auto=format&fit=crop&w=1400&q=85",
    region: "Australia",
    readTime: "7 min",
    publishedAt: "2026-07-04",
  },
  {
    title: "Schengen short-stay briefings for Qatar-based travelers",
    slug: "schengen-short-stay-briefing-from-qatar",
    category: "Travel Briefing",
    excerpt:
      "Itinerary logic, hotel consistency, and return-home ties remain the core of a confident Schengen file.",
    image:
      "https://images.unsplash.com/photo-1467269204594-9661b134dd2b?auto=format&fit=crop&w=1400&q=85",
    region: "Europe",
    readTime: "4 min",
    publishedAt: "2026-06-28",
  },
  {
    title: "Canada visitor pathways: how profiles get reviewed",
    slug: "canada-visitor-pathways-profile-review",
    category: "Visit Visa",
    excerpt:
      "Purpose clarity and documentation rhythm matter more than volume. Here is how strong visitor files are framed.",
    image:
      "https://images.unsplash.com/photo-1503614472-8c93d56e92ce?auto=format&fit=crop&w=1400&q=85",
    region: "Canada",
    readTime: "5 min",
    publishedAt: "2026-06-20",
  },
  {
    title: "Business travel readiness for the United States",
    slug: "us-business-travel-readiness-checklist",
    category: "Business Visa",
    excerpt:
      "From invitation letters to interview narrative, a clean business purpose story reduces avoidable friction.",
    image:
      "https://images.unsplash.com/photo-1485738422979-f5c462d49f74?auto=format&fit=crop&w=1400&q=85",
    region: "United States",
    readTime: "6 min",
    publishedAt: "2026-06-11",
  },
];

export const blogCategories = [
  "All",
  "Study Abroad",
  "Visit Visa",
  "Migration",
  "Travel Briefing",
  "Business Visa",
] as const;
