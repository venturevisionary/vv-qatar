import { notFound } from "next/navigation";

import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { PageShell } from "@/components/shared/page-shell";
import { allCountries } from "@/lib/countries";

export default async function CountryDetailPage({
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
        eyebrow="Country Detail"
        title={`${country.name} visa page foundation`}
        description="This SEO detail route is ready for visa requirements, document checklist, process guidance, embassy information, and related visa categories."
      >
        <div className="teal-card rounded-[2rem] p-8">
          <div className="flex items-center gap-4">
            <span className="text-4xl">{country.flag}</span>
            <div>
              <h2 className="text-3xl font-semibold text-[#073646]">{country.name}</h2>
              <p className="mt-2 text-slate-600">
                Capital: {country.capital} | Region: {country.region}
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
