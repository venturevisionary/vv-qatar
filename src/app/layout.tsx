import type { Metadata } from "next";
import { Alice, Berkshire_Swash, Cormorant_Garamond } from "next/font/google";
import "./globals.css";

import { FloatingWhatsAppButton } from "@/components/shared/floating-whatsapp-button";
import { TrackingNoscript, TrackingScripts } from "@/components/shared/tracking-scripts";
import { WelcomeLeadPopup } from "@/components/shared/welcome-lead-popup";
import { siteConfig } from "@/data/site";

/** Brand moments only — logo, hero brand name, short accent marks */
const displayFont = Berkshire_Swash({
  variable: "--font-display",
  weight: "400",
  subsets: ["latin"],
});

/** Section & page titles — readable premium serif */
const headingFont = Cormorant_Garamond({
  variable: "--font-heading",
  weight: ["500", "600", "700"],
  subsets: ["latin"],
});

/** Body copy & UI text */
const bodyFont = Alice({
  variable: "--font-body",
  weight: "400",
  subsets: ["latin"],
});

// Refresh database-backed public content without requiring a full redeploy.
export const revalidate = 300;

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.website),
  title: {
    default: siteConfig.name,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  authors: [{ name: siteConfig.name, url: siteConfig.website }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  keywords: [
    "visa consultancy Qatar",
    "business consultancy Qatar",
    "company formation Qatar",
    "Venture Visionary",
    "study visa",
    "visit visa",
    "immigration Doha",
    "QFC company setup",
  ],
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
    title: siteConfig.name,
    description: siteConfig.description,
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: siteConfig.brandLogoAlt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.name,
    description: siteConfig.description,
    images: ["/og.png"],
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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${displayFont.variable} ${headingFont.variable} ${bodyFont.variable} h-full antialiased`}
    >
      <body className="flex min-h-full min-w-0 flex-col overflow-x-clip bg-[var(--background)] pb-[calc(6.25rem+env(safe-area-inset-bottom))] text-[#073646] md:pb-0">
        <TrackingNoscript />
        {children}
        <WelcomeLeadPopup />
        <FloatingWhatsAppButton />
        <TrackingScripts />
      </body>
    </html>
  );
}
