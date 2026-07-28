import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { PageShell } from "@/components/shared/page-shell";

export default function ServicesPage() {
  return (
    <>
      <SiteHeader />
      <PageShell
        eyebrow="Services"
        title="Service listing architecture is ready for category filters and detail pages."
        description="This page will host the full consultancy service grid, premium upsells, and service-specific WhatsApp deep links."
      >
        <div className="rounded-3xl border border-white/10 bg-white/5 p-8 text-slate-300">
          Next phase: service cards, CMS-managed descriptions, and `/services/[slug]`
          detail routes.
        </div>
      </PageShell>
      <SiteFooter />
    </>
  );
}
