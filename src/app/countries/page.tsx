import { Suspense } from "react";

import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { CountryDirectory } from "@/components/shared/country-directory";
import { PageShell } from "@/components/shared/page-shell";
import { pageHeroes } from "@/data/page-heroes";
import { CONTINENT_META, paramToContinent } from "@/lib/continents";
import { getCountries, getPageContent } from "@/lib/content";

type CountriesPageProps = {
  searchParams: Promise<{ continent?: string }>;
};

export default async function CountriesPage({ searchParams }: CountriesPageProps) {
  const params = await searchParams;
  const continent = paramToContinent(params.continent);

  const [countries, page] = await Promise.all([
    getCountries(),
    getPageContent("countries", {
      eyebrow: "Countries",
      title: "Explore visa destinations around the world.",
      description:
        "Search the complete destination directory and open country-specific visa guidance. Filter by continent or view every country.",
      heroImage: pageHeroes.countries.image,
      heroAlt: pageHeroes.countries.alt,
    }),
  ]);

  const title = continent
    ? `${CONTINENT_META[continent].label} visa destinations`
    : page.title;
  const description = continent
    ? `${CONTINENT_META[continent].blurb} Browse countries in this continent, or switch to all destinations anytime.`
    : page.description;

  return (
    <>
      <SiteHeader />
      <PageShell
        eyebrow={page.eyebrow}
        title={title}
        description={description}
        heroImage={page.heroImage}
        heroImageAlt={page.heroAlt}
      >
        <div id="explore-countries">
          <Suspense
            fallback={
              <div className="rounded-[2rem] border border-[#073646]/10 bg-white p-8 text-sm text-slate-500">
                Loading destinations…
              </div>
            }
          >
            <CountryDirectory
              countries={countries}
              mode="countries"
              initialContinent={params.continent ?? null}
            />
          </Suspense>
        </div>
      </PageShell>
      <SiteFooter />
    </>
  );
}
