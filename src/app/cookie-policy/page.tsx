import type { Metadata } from "next";

import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { LegalDocumentPage } from "@/components/sections/legal-document-page";
import { PageShell } from "@/components/shared/page-shell";
import { cookiePolicy } from "@/data/legal";

export const metadata: Metadata = {
  title: `${cookiePolicy.title} | Venture Visionary`,
  description: cookiePolicy.description,
};

export default function CookiePolicyPage() {
  return (
    <>
      <SiteHeader />
      <PageShell
        eyebrow={cookiePolicy.eyebrow}
        title={cookiePolicy.title}
        description={cookiePolicy.description}
        heroImage={cookiePolicy.heroImage}
        heroImageAlt={cookiePolicy.heroAlt}
      >
        <LegalDocumentPage document={cookiePolicy} />
      </PageShell>
      <SiteFooter />
    </>
  );
}
