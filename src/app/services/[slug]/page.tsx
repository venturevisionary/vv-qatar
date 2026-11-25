import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { BusinessServiceView } from "@/components/sections/business-service-view";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import {
  businessServices,
  getAllBusinessServiceSlugs,
  getBusinessService,
} from "@/data/business-services";
import { JsonLd } from "@/components/shared/json-ld";
import { getSuccessStories } from "@/lib/content";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

type ServiceDetailPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getAllBusinessServiceSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: ServiceDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getBusinessService(slug);
  if (!service) return { title: "Service" };

  return pageMetadata({
    title: service.seoTitle ?? service.title,
    description: service.shortDesc,
    path: `/services/${service.slug}`,
    image: service.image,
  });
}

export default async function ServiceDetailPage({
  params,
}: ServiceDetailPageProps) {
  const { slug } = await params;
  const service = getBusinessService(slug);

  if (!service) {
    notFound();
  }

  const businessStories = await getSuccessStories({
    pillar: "business",
    serviceSlug: service.slug,
  });

  const relatedServices = businessServices
    .filter((item) => item.category === service.category && item.slug !== service.slug)
    .slice(0, 3)
    .map((item) => ({
      slug: item.slug,
      title: item.title,
      shortDesc: item.shortDesc,
      image: item.image,
      categoryLabel: item.categoryLabel,
    }));

  return (
    <>
      <SiteHeader />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: service.title, path: `/services/${service.slug}` },
        ])}
      />
      <main className="brand-surface flex-1 text-[#073646]">
        <BusinessServiceView
          service={service}
          relatedServices={relatedServices}
          successStories={businessStories}
        />
      </main>
      <SiteFooter />
    </>
  );
}
