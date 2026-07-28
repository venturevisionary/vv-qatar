import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { CountryDirectory } from "@/components/shared/country-directory";
import { PageShell } from "@/components/shared/page-shell";
import { allCountries } from "@/lib/countries";

export default function EmbassiesPage() {
  return (
    <>
      <SiteHeader />
      <PageShell
        eyebrow="Embassies"
        title="Browse embassy access country by country in a searchable world directory."
        description="This page is structured like a premium visa consultancy embassy directory, so each country can later expose embassy address, contact details, map link, office hours, and related visa information."
      >
        <CountryDirectory countries={allCountries} mode="embassies" />
      </PageShell>
      <SiteFooter />
    </>
  );
}
