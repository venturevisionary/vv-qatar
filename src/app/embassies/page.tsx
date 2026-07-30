import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { CountryDirectory } from "@/components/shared/country-directory";
import { PageShell } from "@/components/shared/page-shell";
import { pageHeroes } from "@/data/page-heroes";
import { allCountries } from "@/lib/countries";

export default function EmbassiesPage() {
  return (
    <>
      <SiteHeader />
      <PageShell
        eyebrow="Embassies"
        title="Embassies stay separate, clear, and country-wise for quick access."
        description="Unlike the visual destination gallery on the countries page, this embassy page is kept as a focused directory so users can quickly jump to the right country and view embassy-specific details."
        heroImage={pageHeroes.embassies.image}
        heroImageAlt={pageHeroes.embassies.alt}
      >
        <CountryDirectory countries={allCountries} mode="embassies" />
      </PageShell>
      <SiteFooter />
    </>
  );
}
