import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { CountryDirectory } from "@/components/shared/country-directory";
import { PageShell } from "@/components/shared/page-shell";
import { allCountries } from "@/lib/countries";

export default function CountriesPage() {
  return (
    <>
      <SiteHeader />
      <PageShell
        eyebrow="Countries"
        title="Explore every country through a searchable global visa directory."
        description="This section is now prepared like a real consultancy directory, with world-wide country coverage that can later connect to detailed SEO landing pages, embassy records, requirements, and application guidance."
      >
        <CountryDirectory countries={allCountries} mode="countries" />
      </PageShell>
      <SiteFooter />
    </>
  );
}
