import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { CountryDirectory } from "@/components/shared/country-directory";
import { PageShell } from "@/components/shared/page-shell";
import { pageHeroes } from "@/data/page-heroes";
import { getCountries, getPageContent } from "@/lib/content";

export default async function CountriesPage() {
  const [countries, page] = await Promise.all([
    getCountries(),
    getPageContent("countries", {
      eyebrow: "Countries",
      title: "Explore visa destinations around the world.",
      description:
        "Search the complete destination directory and open country-specific visa guidance.",
      heroImage: pageHeroes.countries.image,
      heroAlt: pageHeroes.countries.alt,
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
        <div id="explore-countries">
          <CountryDirectory countries={countries} mode="countries" />
        </div>
      </PageShell>
      <SiteFooter />
    </>
  );
}
