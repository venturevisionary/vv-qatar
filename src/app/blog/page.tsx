import Image from "next/image";

import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { Reveal } from "@/components/shared/reveal";
import { PageShell } from "@/components/shared/page-shell";
import { pageHeroes } from "@/data/page-heroes";
import { destinations } from "@/data/site";
import { getBlogPosts, getPageContent } from "@/lib/content";

const articles = [
  {
    title: "How to prepare a stronger student visa file from Qatar",
    category: "Student Visa",
    slug: "stronger-student-visa-file-from-qatar",
    image: destinations[0].image,
  },
  {
    title: "Visitor visa mistakes that delay approvals",
    category: "Visit Visa",
    slug: "visitor-visa-mistakes-that-delay-approvals",
    image: destinations[1].image,
  },
  {
    title: "What skilled migration applicants should prepare early",
    category: "Migration",
    slug: "skilled-migration-documents-to-prepare-early",
    image: destinations[2].image,
  },
];

export default async function BlogPage() {
  const [blogPosts, page] = await Promise.all([
    getBlogPosts(articles),
    getPageContent("blog", {
      eyebrow: "Blog",
      title: "Practical visa guidance and immigration insights.",
      description:
        "Read application tips, destination updates, and document guidance from our consultants.",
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
        <div className="grid gap-6 lg:grid-cols-3">
          {blogPosts.map((article, index) => (
            <Reveal
              key={article.title}
              delay={index * 0.08}
              className="teal-card overflow-hidden rounded-[2rem]"
            >
              <div className="relative h-56">
                <Image
                  src={article.image}
                  alt={article.title}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-6">
                <p className="text-sm uppercase tracking-[0.25em] text-[#087d8c]">
                  {article.category}
                </p>
                <h2 className="mt-3 text-3xl font-semibold text-[#073646]">
                  {article.title}
                </h2>
              </div>
            </Reveal>
          ))}
        </div>
      </PageShell>
      <SiteFooter />
    </>
  );
}
