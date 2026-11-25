import type { Metadata } from "next";

import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { CareerPageContent } from "@/components/sections/career-page";
import { PageShell } from "@/components/shared/page-shell";
import { pageHeroes } from "@/data/page-heroes";
import { getPageContent } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

const careerFallback = {
  eyebrow: "Career",
  title: "Build a career that guides people worldwide.",
  description:
    "Join our Qatar-based team. Browse open roles, review responsibilities, and apply in minutes via WhatsApp or email.",
  heroImage: pageHeroes.career.image,
  heroAlt: pageHeroes.career.alt,
};

export async function generateMetadata(): Promise<Metadata> {
  const page = await getPageContent("career", careerFallback);
  return pageMetadata({
    title: page.title,
    description: page.description,
    path: "/career",
    image: page.heroImage,
  });
}

export default async function CareerPage() {
  const page = await getPageContent("career", careerFallback);

  return (
    <>
      <SiteHeader />
      <PageShell
        eyebrow={page.eyebrow}
        title={page.title}
        description={page.description}
        heroImage={page.heroImage}
        heroImageAlt={page.heroAlt}
        path="/career"
      >
        <CareerPageContent />
      </PageShell>
      <SiteFooter />
    </>
  );
}
