import type { Metadata } from "next";

import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { CountryDirectory } from "@/components/shared/country-directory";
import { PageShell } from "@/components/shared/page-shell";
import { pageHeroes } from "@/data/page-heroes";
import { getEmbassyDirectory, getPageContent } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

const embassiesFallback = {
  eyebrow: "Embassies",
  title: "Foreign embassies in Qatar, official directory.",
  description:
    "Browse missions listed on the Hukoomi Qatar government directory, with address, phone, email, and website details.",
  heroImage: pageHeroes.embassies.image,
  heroAlt: pageHeroes.embassies.alt,
};

export async function generateMetadata(): Promise<Metadata> {
  const page = await getPageContent("embassies", embassiesFallback);
  return pageMetadata({
    title: page.title,
    description: page.description,
    path: "/embassies",
    image: page.heroImage,
  });
}

export default async function EmbassiesPage() {
  const [embassies, page] = await Promise.all([
    getEmbassyDirectory(),
    getPageContent("embassies", embassiesFallback),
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
        path="/embassies"
      >
        <CountryDirectory countries={embassies} mode="embassies" />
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
