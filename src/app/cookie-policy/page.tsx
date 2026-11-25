import type { Metadata } from "next";

import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { LegalDocumentPage } from "@/components/sections/legal-document-page";
import { PageShell } from "@/components/shared/page-shell";
import { cookiePolicy } from "@/data/legal";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: cookiePolicy.title,
  description: cookiePolicy.description,
  path: "/cookie-policy",
});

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
        path="/cookie-policy"
      >
        <LegalDocumentPage document={cookiePolicy} />
      </PageShell>
      <SiteFooter />
    </>
  );
}
