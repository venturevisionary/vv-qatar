import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { BlogArticleView } from "@/components/sections/blog-article-view";
import { PageShell } from "@/components/shared/page-shell";
import { blogArticles } from "@/data/blog";
import { getBlogPost, getBlogPosts, getGlobalContent } from "@/lib/content";

export const revalidate = 0;

type BlogDetailPageProps = {
  params: Promise<{ slug: string }>;
};

export default async function BlogDetailPage({ params }: BlogDetailPageProps) {
  const { slug } = await params;
  const [article, allPosts, globalContent] = await Promise.all([
    getBlogPost(slug),
    getBlogPosts(blogArticles),
    getGlobalContent(),
  ]);

  if (!article) {
    notFound();
  }

  const related = allPosts
    .filter((item) => item.slug !== article.slug)
    .sort((a, b) => {
      if (a.category === article.category && b.category !== article.category) {
        return -1;
      }
      if (b.category === article.category && a.category !== article.category) {
        return 1;
      }
      return 0;
    })
    .slice(0, 3);

  const whatsappLink = `https://wa.me/${globalContent.siteConfig.whatsappNumber}?text=${encodeURIComponent(
    `Hello Venture Visionary — I read “${article.title}” and would like a consultation.`
  )}`;

  return (
    <>
      <SiteHeader />
      <PageShell
        eyebrow={article.category}
        title={article.title}
        description={article.excerpt}
        heroImage={article.image}
        heroImageAlt={article.title}
        heroVariant="article"
      >
        <BlogArticleView
          article={article}
          related={related}
          whatsappLink={whatsappLink}
        />
      </PageShell>
      <SiteFooter />
    </>
  );
}

export async function generateStaticParams() {
  const posts = await getBlogPosts(blogArticles);
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: BlogDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = await getBlogPost(slug);

  if (!article) {
    return { title: "Briefing not found" };
  }

  return {
    title: article.title,
    description: article.excerpt,
  };
}
