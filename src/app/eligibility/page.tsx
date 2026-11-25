import type { Metadata } from "next";
import {
  ClipboardCheck,
  MessageCircle,
  Sparkles,
} from "lucide-react";

import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { EligibilityAssessment } from "@/components/sections/eligibility-assessment";
import { PageShell } from "@/components/shared/page-shell";
import { pageHeroes } from "@/data/page-heroes";
import { getCountries, getGlobalContent, getPageContent } from "@/lib/content";
import { MENU_COUNTRY_SLUGS } from "@/lib/countries";
import { pageMetadata } from "@/lib/seo";

const eligibilityFallback = {
  eyebrow: "Eligibility Check",
  title: "Discover the visa pathways that fit your profile.",
  description: "A short guided check. Clear score. Clear next step.",
  heroImage: pageHeroes.eligibility.image,
  heroAlt: pageHeroes.eligibility.alt,
};

export async function generateMetadata(): Promise<Metadata> {
  const page = await getPageContent("eligibility", eligibilityFallback);
  return pageMetadata({
    title: page.title,
    description: page.description,
    path: "/eligibility",
    image: page.heroImage,
  });
}

export default async function EligibilityPage() {
  const [page, countries, global] = await Promise.all([
    getPageContent("eligibility", eligibilityFallback),
    getCountries(),
    getGlobalContent(),
  ]);

  const popular = MENU_COUNTRY_SLUGS.map((slug) =>
    countries.find((c) => c.slug === slug)
  ).filter(Boolean);

  const destinations = [
    ...popular,
    ...countries.filter(
      (c) => !MENU_COUNTRY_SLUGS.includes(c.slug as (typeof MENU_COUNTRY_SLUGS)[number])
    ),
  ]
    .filter((c): c is NonNullable<typeof c> => Boolean(c))
    .map((c) => ({
      name: c.name,
      slug: c.slug,
      code: c.code,
      flagImage: c.flagImage,
    }));

  const highlights = [
    { title: "Ask", text: "Quick guided steps", icon: ClipboardCheck },
    { title: "Score", text: "Instant readiness flash", icon: Sparkles },
    { title: "Talk", text: "WhatsApp or consult", icon: MessageCircle },
  ];

  return (
    <>
      <SiteHeader />
      <PageShell
        eyebrow={page.eyebrow}
        title={page.title}
        description={page.description}
        heroImage={page.heroImage}
        heroImageAlt={page.heroAlt}
        path="/eligibility"
      >
        <div className="mb-8 grid gap-3 sm:grid-cols-3">
          {highlights.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="flex items-center gap-3 rounded-2xl border border-[#073646]/10 bg-white px-4 py-4 shadow-[0_10px_30px_rgba(7,54,70,0.04)]"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#073646] text-[#f5dfa1]">
                  <Icon className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#087d8c]">
                    {item.title}
                  </p>
                  <p className="mt-0.5 text-sm text-[#073646]">{item.text}</p>
                </div>
              </div>
            );
          })}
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
