import type { Metadata } from "next";

import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { LegalDocumentPage } from "@/components/sections/legal-document-page";
import { PageShell } from "@/components/shared/page-shell";
import { refundPolicy } from "@/data/legal";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: refundPolicy.title,
  description: refundPolicy.description,
  path: "/refund-policy",
});

export default function RefundPolicyPage() {
  return (
    <>
      <SiteHeader />
      <PageShell
        eyebrow={refundPolicy.eyebrow}
        title="Refund & Cancellation Policy"
        description={refundPolicy.description}
        heroImage={refundPolicy.heroImage}
        heroImageAlt={refundPolicy.heroAlt}
        path="/refund-policy"
      >
        <LegalDocumentPage document={refundPolicy} />
      </PageShell>
      <SiteFooter />
    </>
  );
}
