import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { EmbassyDetailView } from "@/components/shared/embassy-detail-view";
import { JsonLd } from "@/components/shared/json-ld";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { getCountry, getEmbassy, getEmbassyDirectory } from "@/lib/content";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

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
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Embassies", path: "/embassies" },
          { name: `${country.name} embassy`, path: `/embassies/${country.slug}` },
        ])}
      />
      <EmbassyDetailView country={country} embassy={embassy} />
      <SiteFooter />
    </>
  );
}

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
    return { title: "Embassy not found", robots: { index: false, follow: false } };
  }

  return pageMetadata({
    title: `${country.name} Embassy in Qatar`,
    description: `Official contact details for the ${country.name} embassy or mission in Qatar. Address, phone, email, and website.`,
    path: `/embassies/${slug}`,
    image: country.image,
  });
}

export async function generateStaticParams() {
  const embassies = await getEmbassyDirectory();
  return embassies.map((country) => ({ slug: country.slug }));
}
