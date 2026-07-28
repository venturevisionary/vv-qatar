import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { PageShell } from "@/components/shared/page-shell";

export default function BlogPage() {
  return (
    <>
      <SiteHeader />
      <PageShell
        eyebrow="Blog"
        title="SEO-focused visa and immigration content will be published from this route."
        description="The final module will support categories, featured posts, metadata control, and related article recommendations."
      >
        <div className="rounded-3xl border border-white/10 bg-white/5 p-8 text-slate-300">
          Planned next: CMS-driven post listing, category routes, and blog detail pages.
        </div>
      </PageShell>
      <SiteFooter />
    </>
  );
}
