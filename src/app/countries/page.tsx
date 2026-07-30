import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { CountryDirectory } from "@/components/shared/country-directory";
import { PageShell } from "@/components/shared/page-shell";
import { pageHeroes } from "@/data/page-heroes";
import { allCountries } from "@/lib/countries";

export default function CountriesPage() {
  return (
    <>
      <SiteHeader />
      <PageShell
        eyebrow="Countries"
        title="Every country in the same premium destination gallery style."
        description="Browse famous-place style cards for the full world directory. Twenty countries appear per page with search, filters, and pagination — just like a professional visa consultancy site."
        heroImage={pageHeroes.countries.image}
        heroImageAlt={pageHeroes.countries.alt}
      >
        <div id="explore-countries">
          <CountryDirectory countries={allCountries} mode="countries" />
        </div>
      </PageShell>
      <SiteFooter />
    </>
  );
}
