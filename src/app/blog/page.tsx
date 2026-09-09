import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { BlogMagazine } from "@/components/sections/blog-magazine";
import { PageShell } from "@/components/shared/page-shell";
import { blogArticles } from "@/data/blog";
import { pageHeroes } from "@/data/page-heroes";
import { getBlogPosts, getPageContent } from "@/lib/content";

export const revalidate = 0;

export default async function BlogPage() {
  const [blogPosts, page] = await Promise.all([
    getBlogPosts(blogArticles),
    getPageContent("blog", {
      eyebrow: "News & Insights",
      title: "International visa briefings for modern travelers.",
      description:
        "Destination strategy, application guidance, and immigration notes from Venture Visionary in Qatar.",
      heroImage: pageHeroes.blog.image,
      heroAlt: pageHeroes.blog.alt,
    }),
  ]);

  return (
    <>
      <SiteHeader />
      <PageShell
        eyebrow={page.eyebrow}
        title={page.title}
        description={page.description}
        heroImage={page.heroImage}
        heroImageAlt={page.heroAlt}
      >
        <BlogMagazine articles={blogPosts} />
      </PageShell>
      <SiteFooter />
    </>
  );
}
