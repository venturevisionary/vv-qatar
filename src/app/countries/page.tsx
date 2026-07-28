import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { PageShell } from "@/components/shared/page-shell";

export default function CountriesPage() {
  return (
    <>
      <SiteHeader />
      <PageShell
        eyebrow="Countries"
        title="Country-wise visa information will live here with search, popularity, and detail pages."
        description="This route is reserved for destination-focused SEO pages with requirements, document checklists, embassy links, and related visa types."
      >
        <div className="rounded-3xl border border-white/10 bg-white/5 p-8 text-slate-300">
          Planned next: searchable country grid, popular destinations, and
          `/countries/[slug]` pages.
        </div>
      </PageShell>
      <SiteFooter />
    </>
  );
}
