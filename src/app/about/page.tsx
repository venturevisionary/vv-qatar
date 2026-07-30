import Image from "next/image";

import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { Reveal } from "@/components/shared/reveal";
import { PageShell } from "@/components/shared/page-shell";
import { aboutMetrics, heroImages, reasons } from "@/data/site";
import { pageHeroes } from "@/data/page-heroes";
import { getPageContent, getSiteSetting } from "@/lib/content";

export default async function AboutPage() {
  const [page, metrics, reasonsContent, images] = await Promise.all([
    getPageContent("about", {
      eyebrow: "About Us",
      title:
        "A professional consultancy brand built on trust, clarity, and premium support.",
      description:
        "Venture Visionary supports study, work, visitor, migration, and family pathways with a clear and reassuring client journey.",
      heroImage: pageHeroes.about.image,
      heroAlt: pageHeroes.about.alt,
    }),
    getSiteSetting("aboutMetrics", aboutMetrics),
    getSiteSetting("reasons", reasons),
    getSiteSetting("heroImages", heroImages),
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
        <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr]">
          <Reveal className="relative min-h-[420px] overflow-hidden rounded-[2rem]">
            <Image
              src={images[1] ?? heroImages[1]}
              alt="Airplane wing above clouds"
              fill
              className="object-cover"
            />
          </Reveal>

          <Reveal delay={0.12} className="space-y-8">
            <div className="teal-card rounded-[2rem] p-8">
              <h2 className="text-3xl font-semibold text-[#073646]">Who we are</h2>
              <p className="mt-4 leading-8 text-slate-600">
                We are shaping this platform as a premium visa and immigration consultancy
                website that prioritizes clarity, responsiveness, and client confidence at
                every step of the decision journey.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              {metrics.map((item) => (
                <div key={item.label} className="teal-card rounded-3xl p-5">
                  <p className="text-3xl font-semibold text-[#073646]">{item.value}</p>
                  <p className="mt-2 text-sm text-slate-600">{item.label}</p>
                </div>
              ))}
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {reasonsContent.map((reason) => (
                <div key={reason} className="rounded-3xl bg-[#073646] p-5 text-white">
                  {reason}
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </PageShell>
      <SiteFooter />
    </>
  );
}
