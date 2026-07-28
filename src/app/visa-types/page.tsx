import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { PageShell } from "@/components/shared/page-shell";

export default function VisaTypesPage() {
  return (
    <>
      <SiteHeader />
      <PageShell
        eyebrow="Visa Types"
        title="Seven visa categories can now expand into dedicated SEO-friendly landing pages."
        description="This route will later connect category descriptions, requirements, eligibility summaries, and related countries from the database."
      >
        <div className="rounded-3xl border border-white/10 bg-white/5 p-8 text-slate-300">
          Planned next: student, work, tourist, visit, business, family, and permanent
          residency cards with detail pages.
        </div>
      </PageShell>
      <SiteFooter />
    </>
  );
}
