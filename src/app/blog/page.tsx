import { Suspense } from "react";

import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { BlogMagazine } from "@/components/sections/blog-magazine";
import { PageShell } from "@/components/shared/page-shell";
import { pageHeroes } from "@/data/page-heroes";
import { paramToBlogFilter, pillarLabel, type BlogPillarId } from "@/lib/blog-categories";
import { getBlogPosts, getPageContent } from "@/lib/content";

export const revalidate = 0;

type BlogPageProps = {
  searchParams: Promise<{ category?: string }>;
};

export default async function BlogPage({ searchParams }: BlogPageProps) {
  const params = await searchParams;
  const filter = paramToBlogFilter(params.category);

  const [blogPosts, page] = await Promise.all([
    getBlogPosts(),
    getPageContent("blog", {
      eyebrow: "News & Insights",
      title: "International visa briefings for modern travelers.",
      description:
        "Destination strategy, application guidance, and immigration notes from Venture Visionary in Qatar.",
      heroImage: pageHeroes.blog.image,
      heroAlt: pageHeroes.blog.alt,
    }),
  ]);

  const isPillar = filter === "visa" || filter === "business";
  const title =
    filter === "all"
      ? page.title
      : isPillar
        ? `${pillarLabel(filter as BlogPillarId)} news & briefings`
        : `${filter.replace(/-/g, " ")} news & briefings`;
  const description =
    filter === "all"
      ? page.description
      : filter === "visa"
        ? "Study, visit, work, and migration notes for Qatar-based applicants — filtered to Visa Consultancy."
        : filter === "business"
          ? "Company setup, PRO, licensing, and growth notes — filtered to Business Consultancy."
          : "Stories from this custom category, curated by Venture Visionary.";

  return (
    <>
      <SiteHeader />
      <PageShell
        eyebrow={page.eyebrow}
        title={title}
        description={description}
        heroImage={page.heroImage}
        heroImageAlt={page.heroAlt}
      >
        <Suspense
          fallback={
            <div className="rounded-[2rem] border border-[#073646]/10 bg-white p-8 text-sm text-slate-500">
              Loading stories…
            </div>
          }
        >
          <BlogMagazine
            articles={blogPosts}
            initialCategory={params.category ?? null}
          />
        </Suspense>
      </PageShell>
      <SiteFooter />
    </>
  );
}
