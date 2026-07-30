import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { PageShell } from "@/components/shared/page-shell";
import { pageHeroes } from "@/data/page-heroes";

export default function EligibilityPage() {
  return (
    <>
      <SiteHeader />
      <PageShell
        eyebrow="Eligibility Check"
        title="This route is reserved for the AI-assisted eligibility journey."
        description="It will later combine structured intake, Claude-backed responses, lead capture, and admin-visible submission history."
        heroImage={pageHeroes.eligibility.image}
        heroImageAlt={pageHeroes.eligibility.alt}
      >
        <div className="rounded-3xl border border-white/10 bg-white/5 p-8 text-slate-300">
          Planned next: React Hook Form fields, Zod schemas, `/api/eligibility-check`,
          and analytics events.
        </div>
      </PageShell>
      <SiteFooter />
    </>
  );
}
