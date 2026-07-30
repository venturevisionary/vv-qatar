import Image from "next/image";

import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { Reveal } from "@/components/shared/reveal";
import { PageShell } from "@/components/shared/page-shell";
import { pageHeroes } from "@/data/page-heroes";
import { destinations } from "@/data/site";

const articles = [
  {
    title: "How to prepare a stronger student visa file from Qatar",
    category: "Student Visa",
  },
  {
    title: "Visitor visa mistakes that delay approvals",
    category: "Visit Visa",
  },
  {
    title: "What skilled migration applicants should prepare early",
    category: "Migration",
  },
];

export default function BlogPage() {
  return (
    <>
      <SiteHeader />
      <PageShell
        eyebrow="Blog"
        title="This blog structure is ready for SEO-focused immigration content publishing."
        description="The final version will support categories, featured stories, article metadata, and related-post recommendations for organic growth."
        heroImage={pageHeroes.blog.image}
        heroImageAlt={pageHeroes.blog.alt}
      >
        <div className="grid gap-6 lg:grid-cols-3">
          {articles.map((article, index) => (
            <Reveal
              key={article.title}
              delay={index * 0.08}
              className="teal-card overflow-hidden rounded-[2rem]"
            >
              <div className="relative h-56">
                <Image
                  src={destinations[index].image}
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
