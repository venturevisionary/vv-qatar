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
      <body className="min-h-full bg-slate-950 text-white flex flex-col">
        {children}
      </body>
    </html>
  );
}
