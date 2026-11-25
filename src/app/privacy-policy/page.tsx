import type { Metadata } from "next";

import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { LegalDocumentPage } from "@/components/sections/legal-document-page";
import { PageShell } from "@/components/shared/page-shell";
import { privacyPolicy } from "@/data/legal";
import { withCanonical } from "@/lib/seo";

export const metadata: Metadata = withCanonical("/privacy-policy", {
  title: privacyPolicy.title,
  description: privacyPolicy.description,
});

export default function PrivacyPolicyPage() {
  return (
    <>
      <SiteHeader />
      <PageShell
        eyebrow={privacyPolicy.eyebrow}
        title={privacyPolicy.title}
        description={privacyPolicy.description}
        heroImage={privacyPolicy.heroImage}
        heroImageAlt={privacyPolicy.heroAlt}
      >
        <LegalDocumentPage document={privacyPolicy} />
      </PageShell>
      <SiteFooter />
    </>
  );
}
