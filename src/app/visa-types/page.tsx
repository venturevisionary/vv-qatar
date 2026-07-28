import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { Reveal } from "@/components/shared/reveal";
import { PageShell } from "@/components/shared/page-shell";
import { visaCategories } from "@/data/site";

export default function VisaTypesPage() {
  return (
    <>
      <SiteHeader />
      <PageShell
        eyebrow="Visa Types"
        title="Each visa category is structured to become a dedicated authority page."
        description="From student and work visas to permanent residency pathways, these category routes are ready for detailed requirements and country-specific internal linking."
      >
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {visaCategories.map((category, index) => (
            <Reveal
              key={category.title}
              delay={index * 0.07}
              className="teal-card rounded-[2rem] p-6"
            >
              <p className="text-3xl font-semibold text-[#073646]">{category.title}</p>
              <p className="mt-4 leading-8 text-slate-600">{category.summary}</p>
            </Reveal>
          ))}
        </div>
      </PageShell>
      <SiteFooter />
    </>
  );
}
