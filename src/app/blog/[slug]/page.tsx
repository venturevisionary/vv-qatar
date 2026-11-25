import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { BlogArticleView } from "@/components/sections/blog-article-view";
import { PageShell } from "@/components/shared/page-shell";
import { JsonLd } from "@/components/shared/json-ld";
import { getBlogPost, getBlogPosts, getGlobalContent } from "@/lib/content";
import { articleJsonLd, pageMetadata } from "@/lib/seo";

type BlogDetailPageProps = {
  params: Promise<{ slug: string }>;
};

export default async function BlogDetailPage({ params }: BlogDetailPageProps) {
  const { slug } = await params;
  const [article, allPosts, globalContent] = await Promise.all([
    getBlogPost(slug),
    getBlogPosts(),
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
    `Hello Venture Visionary, I read “${article.title}” and would like a consultation.`
  )}`;

  return (
    <>
      <SiteHeader />
      <JsonLd
        data={articleJsonLd({
          title: article.title,
          description: article.excerpt,
          path: `/blog/${article.slug}`,
          image: article.image,
          publishedAt: article.publishedAt,
        })}
      />
      <PageShell
        eyebrow={article.category}
        title={article.h1?.trim() || article.title}
        description={article.metaDesc?.trim() || article.excerpt}
        heroImage={article.image ?? undefined}
        heroImageAlt={article.h1?.trim() || article.title}
        heroVariant="article"
        path={`/blog/${article.slug}`}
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
  const posts = await getBlogPosts();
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

  return pageMetadata({
    title: article.metaTitle?.trim() || article.title,
    description: article.metaDesc?.trim() || article.excerpt,
    path: `/blog/${slug}`,
    image: article.image,
    type: "article",
    publishedTime: article.publishedAt || undefined,
  });
}
