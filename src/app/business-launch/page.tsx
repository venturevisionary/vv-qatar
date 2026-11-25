import type { Metadata } from "next";

import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { DigitalMarketingView } from "@/components/sections/digital-marketing-view";
import { JsonLd } from "@/components/shared/json-ld";
import { getDigitalMarketing } from "@/lib/digital-marketing";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const page = await getDigitalMarketing();
  return pageMetadata({
    title: page.metaTitle,
    description: page.metaDescription,
    path: "/business-launch",
  });
}

export default async function BusinessLaunchPage() {
  const content = await getDigitalMarketing();

  return (
    <>
      <SiteHeader />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Business Launch", path: "/business-launch" },
        ])}
      />
      <DigitalMarketingView content={content} />
      <SiteFooter />
    </>
  );
}
