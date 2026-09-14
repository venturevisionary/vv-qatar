import Link from "next/link";
import { ArrowRight, BriefcaseBusiness, Plane } from "lucide-react";

import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { Reveal } from "@/components/shared/reveal";
import { PageShell } from "@/components/shared/page-shell";
import { SafeImage } from "@/components/shared/safe-image";
import {
  businessServiceCategories,
  businessServices,
  getVisaServiceHighlights,
  toBusinessServiceCard,
} from "@/data/business-services";
import { pageHeroes } from "@/data/page-heroes";
import { getPageContent } from "@/lib/content";

export default async function ServicesPage() {
  const page = await getPageContent("services", {
    eyebrow: "Visa & Business Consultancy",
    title: "Premium services for global mobility and Qatar business setup.",
    description:
      "From visa pathways to company formation, corporate PRO, HR, IP, and compliance — explore end-to-end consultancy built for entrepreneurs and families in Qatar.",
    heroImage: pageHeroes.services.image,
    heroAlt: pageHeroes.services.alt,
  });

  const visaServices = getVisaServiceHighlights();

  return (
    <>
      <SiteHeader />
      <PageShell
        eyebrow={page.eyebrow}
        title={page.title}
        description={page.description}
        heroImage={page.heroImage}
        heroImageAlt={page.heroAlt}
      >
        <div className="mb-12 flex flex-wrap gap-3">
          <a
            href="#visa-services"
            className="rounded-full border border-[#073646]/15 bg-white px-4 py-2 text-sm font-semibold text-[#073646] hover:border-[#d4af37]"
          >
            Visa Consultancy
          </a>
          {businessServiceCategories.map((category) => (
            <a
              key={category.id}
              href={`#${category.id}`}
              className="rounded-full border border-[#073646]/15 bg-white px-4 py-2 text-sm font-semibold text-[#073646] hover:border-[#d4af37]"
            >
              {category.label}
            </a>
          ))}
        </div>

        <section id="visa-services" className="scroll-mt-28">
          <Reveal className="mb-8 max-w-3xl">
            <div className="flex items-center gap-3 text-[#087d8c]">
              <Plane className="h-5 w-5" />
              <p className="text-sm font-semibold uppercase tracking-[0.24em]">
                Visa Consultancy
              </p>
            </div>
            <h2 className="mt-4 text-3xl font-semibold text-[#073646] sm:text-4xl">
              Global visa pathways from Qatar
            </h2>
            <p className="mt-4 leading-8 text-slate-600">
              Professional visa guidance for study, work, visit, business, family, and
              long-term migration — with document strategy and consultation support.
            </p>
          </Reveal>

          <div className="grid gap-6 md:grid-cols-2">
            {visaServices.map((service, index) => (
              <Reveal key={service.slug} delay={index * 0.05}>
                <Link
                  href={service.href}
                  className="group flex h-full flex-col rounded-[1.75rem] border border-[#073646]/10 bg-white p-7 shadow-[0_16px_40px_rgba(7,54,70,0.08)] transition hover:-translate-y-1 hover:border-[#d4af37]/45"
                >
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#087d8c]">
                    Visa Service
                  </p>
                  <h3 className="mt-3 text-2xl font-semibold text-[#073646]">
                    {service.title}
                  </h3>
                  <p className="mt-3 flex-1 leading-7 text-slate-600">
                    {service.description}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#087d8c] group-hover:text-[#073646]">
                    Explore pathway
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </section>

        {businessServiceCategories.map((category) => {
          const items = businessServices
            .filter((service) => service.category === category.id)
            .map(toBusinessServiceCard);

          if (!items.length) return null;

          return (
            <section
              key={category.id}
              id={category.id}
              className="mt-16 scroll-mt-28 border-t border-[#073646]/10 pt-16"
            >
              <Reveal className="mb-8 max-w-3xl">
                <div className="flex items-center gap-3 text-[#087d8c]">
                  <BriefcaseBusiness className="h-5 w-5" />
                  <p className="text-sm font-semibold uppercase tracking-[0.24em]">
                    {category.label}
                  </p>
                </div>
                <h2 className="mt-4 text-3xl font-semibold text-[#073646] sm:text-4xl">
                  {category.label}
                </h2>
                <p className="mt-4 leading-8 text-slate-600">{category.description}</p>
              </Reveal>

              <div className="grid gap-6 lg:grid-cols-2">
                {items.map((service, index) => (
                  <Reveal key={service.slug} delay={index * 0.04}>
                    <Link
                      href={service.href}
                      className="group grid h-full overflow-hidden rounded-[1.75rem] border border-[#073646]/10 bg-white shadow-[0_16px_40px_rgba(7,54,70,0.08)] transition hover:-translate-y-1 hover:border-[#d4af37]/45 md:grid-cols-[0.85fr_1.15fr]"
                    >
                      <div className="relative min-h-52 bg-[#edf4f6]">
                        <SafeImage
                          src={service.image}
                          alt={service.title}
                          fill
                          sizes="(max-width: 768px) 100vw, 40vw"
                          className="object-cover transition duration-700 group-hover:scale-105"
                        />
                      </div>
                      <div className="flex flex-col p-7">
                        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#087d8c]">
                          {service.categoryLabel}
                        </p>
                        <h3 className="mt-3 text-2xl font-semibold text-[#073646]">
                          {service.title}
                        </h3>
                        <p className="mt-3 flex-1 leading-7 text-slate-600">
                          {service.description}
                        </p>
                        <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#087d8c] group-hover:text-[#073646]">
                          View full service
                          <ArrowRight className="h-4 w-4" />
                        </span>
                      </div>
                    </Link>
                  </Reveal>
                ))}
              </div>
            </section>
          );
        })}
      </PageShell>
      <SiteFooter />
    </>
  );
}
