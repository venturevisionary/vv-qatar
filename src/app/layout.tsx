import type { Metadata } from "next";
import { Alice, Berkshire_Swash, Cormorant_Garamond } from "next/font/google";
import "./globals.css";

import { FloatingWhatsAppButton } from "@/components/shared/floating-whatsapp-button";
import { JsonLd } from "@/components/shared/json-ld";
import { TrackingNoscript, TrackingScripts } from "@/components/shared/tracking-scripts";
import { WelcomeLeadPopup } from "@/components/shared/welcome-lead-popup";
import { siteConfig, socialLinks } from "@/data/site";
import { getSiteSetting } from "@/lib/content";
import { siteGraphJsonLd } from "@/lib/seo";
import {
  buildOrganizationJsonLd,
  DEFAULT_SITE_SEO,
  parseSiteSeo,
  SITE_SEO_SETTING_KEY,
} from "@/lib/site-seo";

/** Brand moments only, logo, hero brand name, short accent marks */
const displayFont = Berkshire_Swash({
  variable: "--font-display",
  weight: "400",
  subsets: ["latin"],
  preload: false,
  display: "swap",
});

/** Section & page titles, readable premium serif */
const headingFont = Cormorant_Garamond({
  variable: "--font-heading",
  weight: ["500", "600", "700"],
  subsets: ["latin"],
  display: "swap",
});

/** Body copy & UI text */
const bodyFont = Alice({
  variable: "--font-body",
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

// Refresh database-backed public content without requiring a full redeploy.
export const revalidate = 300;

export async function generateMetadata(): Promise<Metadata> {
  const raw = await getSiteSetting(SITE_SEO_SETTING_KEY, DEFAULT_SITE_SEO);
  const seo = parseSiteSeo(raw);

  return {
    metadataBase: new URL(siteConfig.website),
    title: {
      default: seo.defaultTitle || siteConfig.name,
      template: `%s | ${siteConfig.name}`,
    },
    description: seo.metaDescription || siteConfig.description,
    applicationName: siteConfig.name,
    authors: [{ name: siteConfig.name, url: siteConfig.website }],
    creator: siteConfig.name,
    publisher: siteConfig.name,
    keywords: seo.keywords.length ? seo.keywords : DEFAULT_SITE_SEO.keywords,
    icons: {
      icon: [
        { url: "/favicon.png", type: "image/png", sizes: "32x32" },
        { url: "/icon-512.png", type: "image/png", sizes: "512x512" },
      ],
      shortcut: "/favicon.png",
      apple: "/apple-touch-icon.png",
    },
    openGraph: {
      type: "website",
      locale: "en_GB",
      url: siteConfig.website,
      siteName: siteConfig.name,
      title: seo.defaultTitle || siteConfig.name,
      description: seo.metaDescription || siteConfig.description,
      images: [
        {
          url: seo.ogImage || "/og.png",
          width: 1200,
          height: 630,
          alt: siteConfig.brandLogoAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: seo.defaultTitle || siteConfig.name,
      description: seo.metaDescription || siteConfig.description,
      images: [seo.ogImage || "/og.png"],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
      },
    },
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const raw = await getSiteSetting(SITE_SEO_SETTING_KEY, DEFAULT_SITE_SEO);
  const seo = parseSiteSeo(raw);
  const organizationJsonLd = buildOrganizationJsonLd(seo);

  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${displayFont.variable} ${headingFont.variable} ${bodyFont.variable} h-full antialiased`}
    >
      <body className="flex min-h-full min-w-0 flex-col overflow-x-clip bg-[var(--background)] pb-[calc(6.25rem+env(safe-area-inset-bottom))] text-[#073646] md:pb-0">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd),
          }}
        />
        <JsonLd
          data={siteGraphJsonLd(
            [seo.linkedInUrl, ...seo.sameAs, ...socialLinks.map((link) => link.href)].filter(
              (url, index, list) => Boolean(url) && list.indexOf(url) === index
            )
          )}
        />
        <TrackingNoscript />
        {children}
        <WelcomeLeadPopup />
        <FloatingWhatsAppButton />
        <TrackingScripts />
      </body>
    </html>
  );
}
