import { Suspense } from "react";

import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { CountryDirectory } from "@/components/shared/country-directory";
import { PageShell } from "@/components/shared/page-shell";
import { pageHeroes } from "@/data/page-heroes";
import { getEmbassyDirectory, getPageContent } from "@/lib/content";

export default async function EmbassiesPage() {
  const [embassies, page] = await Promise.all([
    getEmbassyDirectory(),
    getPageContent("embassies", {
      eyebrow: "Embassies",
      title: "Foreign embassies in Qatar — official directory.",
      description:
        "Browse missions listed on the Hukoomi Qatar government directory, with address, phone, email, and website details.",
      heroImage: pageHeroes.embassies.image,
      heroAlt: pageHeroes.embassies.alt,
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
        <Suspense
          fallback={
            <div className="rounded-[2rem] border border-[#073646]/10 bg-white p-8 text-sm text-slate-500">
              Loading embassies…
            </div>
          }
        >
          <CountryDirectory countries={embassies} mode="embassies" />
        </Suspense>
        <p className="mt-8 text-center text-xs leading-6 text-slate-500">
          Contact details sourced from the official{" "}
          <a
            href="https://hukoomi.gov.qa/en/directory?path=embassies"
            target="_blank"
            rel="noreferrer"
            className="font-semibold text-[#087d8c] hover:underline"
          >
            Hukoomi embassies directory
          </a>
          . Always confirm hours and appointment rules with the mission before visiting.
        </p>
      </PageShell>
      <SiteFooter />
    </>
  );
}
