import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { PageShell } from "@/components/shared/page-shell";
import { pageHeroes } from "@/data/page-heroes";
import { getPageContent } from "@/lib/content";

export default async function EligibilityPage() {
  const page = await getPageContent("eligibility", {
    eyebrow: "Eligibility Check",
    title: "Discover the visa pathways that fit your profile.",
    description:
      "Share your travel or migration goals to begin a structured eligibility assessment.",
    heroImage: pageHeroes.eligibility.image,
    heroAlt: pageHeroes.eligibility.alt,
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
        <div className="rounded-3xl border border-white/10 bg-white/5 p-8 text-slate-300">
          Planned next: React Hook Form fields, Zod schemas, `/api/eligibility-check`,
          and analytics events.
        </div>
      </PageShell>
      <SiteFooter />
    </>
  );
}
