import type { Metadata } from "next";
import { Alice, Berkshire_Swash, Cormorant_Garamond } from "next/font/google";
import "./globals.css";

import { FloatingWhatsAppButton } from "@/components/shared/floating-whatsapp-button";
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
  title: {
    default: siteConfig.name,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  icons: {
    icon: [{ url: siteConfig.brandLogo, type: "image/jpeg" }],
    shortcut: siteConfig.brandLogo,
    apple: siteConfig.brandLogo,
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
      className={`${displayFont.variable} ${headingFont.variable} ${bodyFont.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-[var(--background)] pb-[calc(6.25rem+env(safe-area-inset-bottom))] text-[#073646] md:pb-0">
        {children}
        <WelcomeLeadPopup />
        <FloatingWhatsAppButton />
      </body>
    </html>
  );
}
