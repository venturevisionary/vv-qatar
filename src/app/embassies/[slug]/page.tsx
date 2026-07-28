import { notFound } from "next/navigation";

import { EmbassyDetailView } from "@/components/shared/embassy-detail-view";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { allCountries } from "@/lib/countries";

export default async function EmbassyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const country = allCountries.find((item) => item.slug === slug);

  if (!country) {
    notFound();
  }

  return (
    <>
      <SiteHeader />
      <EmbassyDetailView country={country} />
      <SiteFooter />
    </>
  );
}

export function generateStaticParams() {
  return allCountries.map((country) => ({ slug: country.slug }));
}
