import type { Metadata } from "next";

import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { BlogMagazine } from "@/components/sections/blog-magazine";
import { PageShell } from "@/components/shared/page-shell";
import { pageHeroes } from "@/data/page-heroes";
import { paramToBlogFilter, pillarLabel, type BlogPillarId } from "@/lib/blog-categories";
import { getBlogPosts, getPageContent } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

const blogFallback = {
  eyebrow: "Insights",
  title: "International visa briefings for modern travelers.",
  description:
    "Destination strategy, application guidance, and immigration notes from Venture Visionary in Qatar.",
  heroImage: pageHeroes.blog.image,
  heroAlt: pageHeroes.blog.alt,
};

export async function generateMetadata({
  searchParams,
}: BlogPageProps): Promise<Metadata> {
  const params = await searchParams;
  const filter = paramToBlogFilter(params.category);
  const page = await getPageContent("blog", blogFallback);
  const isPillar = filter === "visa" || filter === "business";
  const title =
    filter === "all"
      ? page.title
      : isPillar
        ? `${pillarLabel(filter as BlogPillarId)} insights and briefings`
        : `${filter.replace(/-/g, " ")} insights and briefings`;
  const description =
    filter === "all"
      ? page.description
      : filter === "visa"
        ? "Study, visit, work, and migration notes for Qatar-based applicants."
        : filter === "business"
          ? "Company setup, PRO, licensing, and growth notes from the business desk."
          : "Stories from this topic, curated by Venture Visionary.";

  return pageMetadata({
    title,
    description,
    path: filter === "all" ? "/blog" : `/blog?category=${encodeURIComponent(filter)}`,
    image: page.heroImage,
  });
}

type BlogPageProps = {
  searchParams: Promise<{ category?: string }>;
};

export default async function BlogPage({ searchParams }: BlogPageProps) {
  const params = await searchParams;
  const filter = paramToBlogFilter(params.category);

  const [blogPosts, page] = await Promise.all([
    getBlogPosts(),
    getPageContent("blog", blogFallback),
  ]);

  const isPillar = filter === "visa" || filter === "business";
  const title =
    filter === "all"
      ? page.title
      : isPillar
        ? `${pillarLabel(filter as BlogPillarId)} insights and briefings`
        : `${filter.replace(/-/g, " ")} insights and briefings`;
  const description =
    filter === "all"
      ? page.description
      : filter === "visa"
        ? "Study, visit, work, and migration notes for Qatar-based applicants."
        : filter === "business"
          ? "Company setup, PRO, licensing, and growth notes from the business desk."
          : "Stories from this custom topic, curated by Venture Visionary.";

  return (
    <>
      <SiteHeader />
      <PageShell
        eyebrow={page.eyebrow}
        title={title}
        description={description}
        heroImage={page.heroImage}
        heroImageAlt={page.heroAlt}
        path={filter === "all" ? "/blog" : `/blog?category=${encodeURIComponent(filter)}`}
      >
        <BlogMagazine
          articles={blogPosts}
          initialCategory={params.category ?? null}
        />
      </PageShell>
      <SiteFooter />
    </>
  );
}
