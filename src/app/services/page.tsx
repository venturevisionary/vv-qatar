import Image from "next/image";

import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { Reveal } from "@/components/shared/reveal";
import { PageShell } from "@/components/shared/page-shell";
import { destinations, serviceHighlights } from "@/data/site";
import { pageHeroes } from "@/data/page-heroes";

export default function ServicesPage() {
  return (
    <>
      <SiteHeader />
      <PageShell
        eyebrow="Services"
        title="Service architecture designed for both standard and premium consultancy offers."
        description="Each service can grow into its own landing page with process, eligibility, FAQs, country matches, and direct WhatsApp conversion paths."
        heroImage={pageHeroes.services.image}
        heroImageAlt={pageHeroes.services.alt}
      >
        <div className="grid gap-6 lg:grid-cols-2">
          {serviceHighlights.map((service, index) => (
            <Reveal
              key={service.title}
              delay={index * 0.08}
              className="teal-card overflow-hidden rounded-[2rem]"
            >
              <div className="grid h-full md:grid-cols-[0.9fr_1.1fr]">
                <div className="relative min-h-72">
                  <Image
                    src={destinations[index % destinations.length].image}
                    alt={service.title}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-8">
                  <p className="text-sm uppercase tracking-[0.25em] text-[#087d8c]">
                    Service {index + 1}
                  </p>
                  <h2 className="mt-3 text-3xl font-semibold text-[#073646]">
                    {service.title}
                  </h2>
                  <p className="mt-4 leading-8 text-slate-600">{service.description}</p>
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
