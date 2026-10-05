import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { EmbassyDetailView } from "@/components/shared/embassy-detail-view";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { getCountry, getEmbassy, getEmbassyDirectory } from "@/lib/content";
import { withCanonical } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const [country, embassy] = await Promise.all([
    getCountry(slug),
    getEmbassy(slug),
  ]);

  if (!country || !embassy) {
    return { title: "Embassy not found" };
  }

  return withCanonical(`/embassies/${slug}`, {
    title: `${country.name} Embassy in Qatar`,
    description: `Official contact details for the ${country.name} embassy or mission in Qatar — address, phone, email, and website.`,
  });
}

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

  if (!country || !embassy) {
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
  const embassies = await getEmbassyDirectory();
  return embassies.map((country) => ({ slug: country.slug }));
}
