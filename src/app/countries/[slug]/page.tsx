import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { CountryDetailView } from "@/components/shared/country-detail-view";
import {
  getContinentId,
  getCountriesForContinent,
} from "@/lib/continents";
import { JsonLd } from "@/components/shared/json-ld";
import { getCountries, getCountry, getGlobalContent, getSuccessStories } from "@/lib/content";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export default async function CountryDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [country, countries, globalContent, successStories] = await Promise.all([
    getCountry(slug),
    getCountries(),
    getGlobalContent(),
    getSuccessStories({ countrySlug: slug }),
  ]);

  if (!country) {
    notFound();
  }

  const continent = getContinentId(country);
  const relatedCountries = continent
    ? getCountriesForContinent(countries, continent)
        .filter((item) => item.slug !== country.slug)
        .slice(0, 8)
        .map((item) => ({
          slug: item.slug,
          name: item.name,
          image: item.image,
          imageLabel: item.imageLabel,
        }))
    : [];

  return (
    <>
      <SiteHeader />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Countries", path: "/countries" },
          { name: `${country.name} visa`, path: `/countries/${country.slug}` },
        ])}
      />
      <CountryDetailView
        country={country}
        continent={continent}
        relatedCountries={relatedCountries}
        successStories={successStories}
        contact={{
          whatsappNumber: globalContent.siteConfig.whatsappNumber,
          phoneNumber: globalContent.siteConfig.phoneNumber,
        }}
      />
      <SiteFooter />
    </>
  );
}

export async function generateStaticParams() {
  const countries = await getCountries();
  return countries.map((country) => ({ slug: country.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const country = await getCountry(slug);

  if (!country) {
    return { title: "Country not found" };
  }

  return pageMetadata({
    title: `${country.name} Visa from Qatar`,
    description: `Apply for a ${country.name} visa from Qatar with Venture Visionary. Documents, processing guidance, and expert support.`,
    path: `/countries/${country.slug}`,
    image: country.image,
  });
}
