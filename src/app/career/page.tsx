import type { Metadata } from "next";

import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { CareerPageContent } from "@/components/sections/career-page";
import { PageShell } from "@/components/shared/page-shell";
import { pageHeroes } from "@/data/page-heroes";
import { getPageContent } from "@/lib/content";
import { withCanonical } from "@/lib/seo";

export const metadata: Metadata = withCanonical("/career", {
  title: "Career",
  description:
    "Join Venture Visionary in Doha. Explore open job vacancies in visa advisory, client relations, compliance, and growth.",
});

export default async function CareerPage() {
  const page = await getPageContent("career", {
    eyebrow: "Career",
    title: "Build a career that guides people worldwide.",
    description:
      "Join our Qatar-based team. Browse open roles, review responsibilities, and apply in minutes via WhatsApp or email.",
    heroImage: pageHeroes.career.image,
    heroAlt: pageHeroes.career.alt,
  });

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
        <CareerPageContent />
      </PageShell>
      <SiteFooter />
    </>
  );
}
