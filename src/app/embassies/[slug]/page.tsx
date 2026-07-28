import { notFound } from "next/navigation";

import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { PageShell } from "@/components/shared/page-shell";
import { allCountries } from "@/lib/countries";

export default async function EmbassyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const country = allCountries.find((item) => item.slug === slug);

  if (!country) {
    notFound();
  }

  return (
    <>
      <SiteHeader />
      <PageShell
        eyebrow="Embassy Detail"
        title={`${country.name} embassy page foundation`}
        description="This route is ready for embassy address, map link, contact info, office hours, and embassy-specific visa notes."
      >
        <div className="teal-card rounded-[2rem] p-8">
          <div className="flex items-center gap-4">
            <span className="text-4xl">{country.flag}</span>
            <div>
              <h2 className="text-3xl font-semibold text-[#073646]">
                {country.name} Embassy
              </h2>
              <p className="mt-2 text-slate-600">
                Placeholder structure for Doha-facing embassy information and visa support.
              </p>
            </div>
          </div>
        </div>
      </PageShell>
      <SiteFooter />
    </>
  );
}

export function generateStaticParams() {
  return allCountries.map((country) => ({ slug: country.slug }));
}
