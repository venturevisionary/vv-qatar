import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { PageShell } from "@/components/shared/page-shell";

export default function AboutPage() {
  return (
    <>
      <SiteHeader />
      <PageShell
        eyebrow="About Us"
        title="A professional platform for modern visa and immigration consulting."
        description="This route is ready for company overview, mission, team credibility, and trust-building content from your requirement document."
      >
        <div className="rounded-3xl border border-white/10 bg-white/5 p-8 text-slate-300">
          Phase 2 will expand this page with mission, vision, team cards, timeline, and
          proof-based company positioning.
        </div>
      </PageShell>
      <SiteFooter />
    </>
  );
}
