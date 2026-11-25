import type { Metadata } from "next";

import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { AboutPageView } from "@/components/sections/about-page";
import { JsonLd } from "@/components/shared/json-ld";
import { defaultAboutPageContent } from "@/data/about";
import { parseAboutPage } from "@/lib/about-team";
import { getGlobalContent, getSiteSetting } from "@/lib/content";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "About the Doha consultancy",
  description:
    "Meet Venture Visionary, a Qatar-based team for visa guidance, company formation, and corporate support in Doha.",
  path: "/about",
});

export default async function AboutPage() {
  const [{ officeLocations, siteConfig }, aboutRaw] = await Promise.all([
    getGlobalContent(),
    getSiteSetting("aboutPage", defaultAboutPageContent),
  ]);
  const aboutContent = parseAboutPage(aboutRaw);
  const office = officeLocations[0];
  const mapsEmbedUrl =
    office?.mapsEmbedUrl ||
    siteConfig.mapsEmbedUrl ||
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3607.82!2d51.5206083!3d25.2752613!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e45cf0f3e4497ab%3A0xc3682460863587b8!2sVenture%20Visionary-%20Visa%20Consultancy%20in%20Qatar!5e0!3m2!1sen!2sqa!4v1722600000000!5m2!1sen!2sqa";

  return (
    <>
      <SiteHeader />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ])}
      />
      <AboutPageView
        content={aboutContent}
        mapsEmbedUrl={mapsEmbedUrl}
        mapsUrl={office?.mapsUrl || siteConfig.mapsUrl}
        whatsappNumber={siteConfig.whatsappNumber}
      />
      <SiteFooter />
    </>
  );
}
