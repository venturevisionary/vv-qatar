import type { Metadata } from "next";

import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { HomePage } from "@/components/sections/home-page";
import { siteConfig } from "@/data/site";
import { getSiteSetting } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { DEFAULT_SITE_SEO, parseSiteSeo, SITE_SEO_SETTING_KEY } from "@/lib/site-seo";

export async function generateMetadata(): Promise<Metadata> {
  const seo = parseSiteSeo(await getSiteSetting(SITE_SEO_SETTING_KEY, DEFAULT_SITE_SEO));
  return pageMetadata({
    title: seo.defaultTitle || "Visa and Business Consultancy in Qatar",
    description: seo.metaDescription || siteConfig.description,
    path: "/",
    image: seo.ogImage,
    absoluteTitle: true,
  });
}

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <HomePage />
      </main>
      <SiteFooter />
    </>
  );
}
