import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { EligibilityAssessment } from "@/components/sections/eligibility-assessment";
import { PageShell } from "@/components/shared/page-shell";
import { pageHeroes } from "@/data/page-heroes";
import { getCountries, getGlobalContent, getPageContent } from "@/lib/content";
import { MENU_COUNTRY_SLUGS } from "@/lib/countries";

export default async function EligibilityPage() {
  const [page, countries, global] = await Promise.all([
    getPageContent("eligibility", {
      eyebrow: "Eligibility Check",
      title: "Discover the visa pathways that fit your profile.",
      description:
        "Answer a few guided questions. We analyse your destination, purpose, and readiness — then share a clear briefing with next steps.",
      heroImage: pageHeroes.eligibility.image,
      heroAlt: pageHeroes.eligibility.alt,
    }),
    getCountries(),
    getGlobalContent(),
  ]);

  const popular = MENU_COUNTRY_SLUGS.map((slug) =>
    countries.find((c) => c.slug === slug)
  ).filter(Boolean);

  const destinations = [
    ...popular,
    ...countries.filter((c) => !MENU_COUNTRY_SLUGS.includes(c.slug as (typeof MENU_COUNTRY_SLUGS)[number])),
  ]
    .filter((c): c is NonNullable<typeof c> => Boolean(c))
    .map((c) => ({
      name: c.name,
      slug: c.slug,
      flag: c.flag,
    }));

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
        <div className="mb-10 grid gap-4 sm:grid-cols-3">
          {[
            {
              title: "Guided questions",
              text: "Destination, purpose, timeline, and readiness — no forms maze.",
            },
            {
              title: "Instant briefing",
              text: "Score, pathway fit, document focus, and clear next steps.",
            },
            {
              title: "Human follow-up",
              text: "Take your result to WhatsApp or book a free consultation.",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-[#073646]/10 bg-white/80 px-5 py-4"
            >
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#087d8c]">
                {item.title}
              </p>
              <p className="mt-2 text-sm leading-6 text-slate-600">{item.text}</p>
            </div>
          ))}
        </div>

        <EligibilityAssessment
          destinations={destinations}
          whatsappNumber={global.siteConfig.whatsappNumber}
        />
      </PageShell>
      <SiteFooter />
    </>
  );
}
