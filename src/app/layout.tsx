import type { Metadata } from "next";
import { Alice, Berkshire_Swash } from "next/font/google";
import "./globals.css";

import { siteConfig } from "@/data/site";

const headingFont = Berkshire_Swash({
  variable: "--font-heading",
  weight: "400",
  subsets: ["latin"],
});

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
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${headingFont.variable} ${bodyFont.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-slate-950 pb-24 text-white md:pb-0">
        {children}
      </body>
    </html>
  );
}
