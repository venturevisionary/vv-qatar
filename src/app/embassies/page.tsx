import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { CountryDirectory } from "@/components/shared/country-directory";
import { PageShell } from "@/components/shared/page-shell";
import { pageHeroes } from "@/data/page-heroes";
import { getCountries, getPageContent } from "@/lib/content";

export default async function EmbassiesPage() {
  const [countries, page] = await Promise.all([
    getCountries(),
    getPageContent("embassies", {
      eyebrow: "Embassies",
      title: "Find embassy information country by country.",
      description:
        "Search the embassy directory and open available mission, contact, and consular details.",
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
        <CountryDirectory countries={countries} mode="embassies" />
      </PageShell>
      <SiteFooter />
    </>
  );
}
