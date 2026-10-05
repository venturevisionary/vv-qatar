import type { Metadata } from "next";

import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { LegalDocumentPage } from "@/components/sections/legal-document-page";
import { PageShell } from "@/components/shared/page-shell";
import { termsAndConditions } from "@/data/legal";
import { withCanonical } from "@/lib/seo";

export const metadata: Metadata = withCanonical("/terms-and-conditions", {
  title: termsAndConditions.title,
  description: termsAndConditions.description,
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
      >
        <LegalDocumentPage document={termsAndConditions} />
      </PageShell>
      <SiteFooter />
    </>
  );
}
