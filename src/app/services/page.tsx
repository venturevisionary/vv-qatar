import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { Reveal } from "@/components/shared/reveal";
import { SafeImage } from "@/components/shared/safe-image";
import { PageShell } from "@/components/shared/page-shell";
import { pageHeroes } from "@/data/page-heroes";
import { getPageContent, getServices } from "@/lib/content";
import { serviceImageForIndex } from "@/lib/media";

export default async function ServicesPage() {
  const [services, page] = await Promise.all([
    getServices(),
    getPageContent("services", {
      eyebrow: "Services",
      title: "Professional visa services built around every stage of your journey.",
      description:
        "Explore profile assessment, document preparation, appointment support, and destination-specific visa guidance.",
      heroImage: pageHeroes.services.image,
      heroAlt: pageHeroes.services.alt,
    }),
  ]);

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
        <div className="grid gap-6 lg:grid-cols-2">
          {services.map((service, index) => (
            <Reveal
              key={service.title}
              delay={index * 0.08}
              className="teal-card overflow-hidden rounded-[2rem]"
            >
              <div className="grid h-full md:grid-cols-[0.9fr_1.1fr]">
                <div className="relative min-h-72 overflow-hidden bg-[#edf4f6]">
                  <SafeImage
                    src={serviceImageForIndex(index, service.image)}
                    alt={service.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 40vw"
                    className="object-cover"
                    priority={index < 2}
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
