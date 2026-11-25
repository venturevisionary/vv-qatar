import type { Metadata } from "next";

import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { LegalDocumentPage } from "@/components/sections/legal-document-page";
import { PageShell } from "@/components/shared/page-shell";
import { termsAndConditions } from "@/data/legal";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: termsAndConditions.title,
  description: termsAndConditions.description,
  path: "/terms-and-conditions",
});

export default function TermsAndConditionsPage() {
  return (
    <>
      <SiteHeader />
      <PageShell
        eyebrow={termsAndConditions.eyebrow}
        title={termsAndConditions.title}
        description={termsAndConditions.description}
        heroImage={termsAndConditions.heroImage}
        heroImageAlt={termsAndConditions.heroAlt}
        path="/terms-and-conditions"
      >
        <LegalDocumentPage document={termsAndConditions} />
      </PageShell>
      <SiteFooter />
    </>
  );
}
