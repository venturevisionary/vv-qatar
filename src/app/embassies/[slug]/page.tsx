import { notFound } from "next/navigation";

import { EmbassyDetailView } from "@/components/shared/embassy-detail-view";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { getCountries, getCountry, getEmbassy } from "@/lib/content";

export default async function EmbassyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [country, embassy] = await Promise.all([
    getCountry(slug),
    getEmbassy(slug),
  ]);

  if (!country) {
    notFound();
  }

  return (
    <>
      <SiteHeader />
      <EmbassyDetailView country={country} embassy={embassy} />
      <SiteFooter />
    </>
  );
}

export async function generateStaticParams() {
  const countries = await getCountries();
  return countries.map((country) => ({ slug: country.slug }));
}
