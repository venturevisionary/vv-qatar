import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BriefcaseBusiness, Plane } from "lucide-react";

import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { SuccessStoriesGallery } from "@/components/sections/success-stories-gallery";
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
import { getPageContent, getSuccessStories } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

const servicesFallback = {
  eyebrow: "Visa & Business Consultancy",
  title: "Premium services for global mobility and Qatar business setup.",
  description:
    "From visa pathways to company formation, corporate PRO, HR, IP, and compliance, explore end-to-end consultancy built for entrepreneurs and families in Qatar.",
  heroImage: pageHeroes.services.image,
  heroAlt: pageHeroes.services.alt,
};

export async function generateMetadata(): Promise<Metadata> {
  const page = await getPageContent("services", servicesFallback);
  return pageMetadata({
    title: page.title,
    description: page.description,
    path: "/services",
    image: page.heroImage,
  });
}

export default async function ServicesPage() {
  const [page, businessStories] = await Promise.all([
    getPageContent("services", servicesFallback),
    getSuccessStories("business"),
  ]);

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
        path="/services"
      >
        <div className="sticky top-[calc(var(--site-header-height)+0.35rem)] z-30 -mx-4 mb-6 border-b border-[#073646]/8 bg-[#edf4f6]/92 px-4 py-2.5 backdrop-blur-md sm:static sm:z-auto sm:mx-0 sm:mb-12 sm:border-0 sm:bg-transparent sm:px-0 sm:py-0 sm:backdrop-blur-none">
          <div className="flex gap-2 overflow-x-auto pb-0.5 [-ms-overflow-style:none] [scrollbar-width:none] sm:flex-wrap sm:overflow-visible [&::-webkit-scrollbar]:hidden">
            <a
              href="#visa-services"
              className="shrink-0 rounded-full border border-[#073646]/15 bg-white px-3.5 py-2 text-sm font-semibold whitespace-nowrap text-[#073646] hover:border-[#d4af37] sm:px-4"
            >
              Visa Consultancy
            </a>
            <Link
              href="/business-launch"
              className="shrink-0 rounded-full border border-[#073646]/15 bg-white px-3.5 py-2 text-sm font-semibold whitespace-nowrap text-[#073646] hover:border-[#d4af37] sm:px-4"
            >
              Business Launch
            </Link>
            {businessServiceCategories.map((category) => (
              <a
                key={category.id}
                href={`#${category.id}`}
                className="shrink-0 rounded-full border border-[#073646]/15 bg-white px-3.5 py-2 text-sm font-semibold whitespace-nowrap text-[#073646] hover:border-[#d4af37] sm:px-4"
              >
                {category.label}
              </a>
            ))}
          </div>
        </div>

        <section id="visa-services" className="scroll-mt-28">
          <Reveal className="mb-6 max-w-3xl sm:mb-8">
            <div className="flex items-center gap-3 text-[#087d8c]">
              <Plane className="h-5 w-5 shrink-0" />
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] sm:text-sm sm:tracking-[0.24em]">
                Visa Consultancy
              </p>
            </div>
            <h2 className="mt-3 text-2xl font-semibold text-[#073646] sm:mt-4 sm:text-4xl">
              Global visa pathways from Qatar
            </h2>
            <p className="mt-3 leading-7 text-slate-600 sm:mt-4 sm:leading-8">
              Professional visa guidance for study, work, visit, business, family, and
              long-term migration, with document strategy and consultation support.
            </p>
          </Reveal>

          <div className="grid auto-rows-fr gap-4 sm:gap-6 md:grid-cols-2">
            {visaServices.map((service, index) => (
              <Reveal key={service.slug} delay={index * 0.05} className="h-full">
                <Link
                  href={service.href}
                  className="group flex h-full flex-col rounded-[1.35rem] border border-[#073646]/10 bg-white p-5 shadow-[0_16px_40px_rgba(7,54,70,0.08)] transition hover:-translate-y-1 hover:border-[#d4af37]/45 sm:rounded-[1.75rem] sm:p-7"
                >
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#087d8c] sm:text-xs sm:tracking-[0.2em]">
                    Visa Service
                  </p>
                  <h3 className="mt-2 break-words text-xl font-semibold text-[#073646] sm:mt-3 sm:text-2xl">
                    {service.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-6 text-slate-600 sm:mt-3 sm:text-base sm:leading-7">
                    {service.description}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#087d8c] group-hover:text-[#073646] sm:mt-5">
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
              className="mt-12 scroll-mt-28 border-t border-[#073646]/10 pt-10 sm:mt-16 sm:pt-16"
            >
              <Reveal className="mb-6 max-w-3xl sm:mb-8">
                <div className="flex items-center gap-3 text-[#087d8c]">
                  <BriefcaseBusiness className="h-5 w-5 shrink-0" />
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] sm:text-sm sm:tracking-[0.24em]">
                    {category.label}
                  </p>
                </div>
                <h2 className="mt-3 break-words text-2xl font-semibold text-[#073646] sm:mt-4 sm:text-4xl">
                  {category.label}
                </h2>
                <p className="mt-3 leading-7 text-slate-600 sm:mt-4 sm:leading-8">
                  {category.description}
                </p>
              </Reveal>

              <div className="grid gap-4 sm:gap-6 lg:grid-cols-2">
                {items.map((service, index) => (
                  <Reveal key={service.slug} delay={index * 0.04}>
                    <Link
                      href={service.href}
                      className="group grid h-full overflow-hidden rounded-[1.35rem] border border-[#073646]/10 bg-white shadow-[0_16px_40px_rgba(7,54,70,0.08)] transition hover:-translate-y-1 hover:border-[#d4af37]/45 sm:rounded-[1.75rem] md:grid-cols-[0.85fr_1.15fr]"
                    >
                      <div className="relative min-h-44 bg-[#edf4f6] sm:min-h-52">
                        <SafeImage
                          src={service.image}
                          alt={service.title}
                          fill
                          sizes="(max-width: 768px) 100vw, 40vw"
                          className="object-cover transition duration-700 group-hover:scale-105"
                        />
                      </div>
                      <div className="flex min-w-0 flex-col p-5 sm:p-7">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#087d8c] sm:text-xs sm:tracking-[0.2em]">
                          {service.categoryLabel}
                        </p>
                        <h3 className="mt-2 break-words text-xl font-semibold text-[#073646] sm:mt-3 sm:text-2xl">
                          {service.title}
                        </h3>
                        <p className="mt-2 flex-1 text-sm leading-6 text-slate-600 sm:mt-3 sm:text-base sm:leading-7">
                          {service.description}
                        </p>
                        <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#087d8c] group-hover:text-[#073646] sm:mt-5">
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
      <SuccessStoriesGallery
        stories={businessStories}
        eyebrow="Business Success Stories"
        title="Founders who built with clarity in Qatar."
        description="Company setup, PRO, and corporate journeys from admin, each story linked to a country and shown on that destination page too."
        ctaLabel="Start your setup"
      />
      <SiteFooter />
    </>
  );
}
