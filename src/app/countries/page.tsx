import Image from "next/image";

import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { Reveal } from "@/components/shared/reveal";
import { PageShell } from "@/components/shared/page-shell";
import { destinations } from "@/data/site";

export default function CountriesPage() {
  return (
    <>
      <SiteHeader />
      <PageShell
        eyebrow="Countries"
        title="Country pages are designed to become your strongest SEO and lead assets."
        description="Every destination can carry its own requirements, process explanation, embassy info, FAQs, and related visa-type linking."
      >
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {destinations.map((destination, index) => (
            <Reveal
              key={destination.name}
              delay={index * 0.08}
              className="teal-card overflow-hidden rounded-[2rem]"
            >
              <div className="relative h-60">
                <Image
                  src={destination.image}
                  alt={destination.name}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="space-y-3 p-6">
                <h2 className="text-3xl font-semibold text-[#073646]">{destination.name}</h2>
                <p className="leading-7 text-slate-600">{destination.summary}</p>
                <div className="inline-flex rounded-full bg-[#073646] px-4 py-2 text-sm font-semibold text-white">
                  Detail page coming next
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </PageShell>
      <SiteFooter />
    </>
  );
}
