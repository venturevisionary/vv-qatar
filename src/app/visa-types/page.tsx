import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  BadgeCheck,
  BriefcaseBusiness,
  GraduationCap,
  HeartHandshake,
  Plane,
  ShieldCheck,
  Users,
} from "lucide-react";

import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { SuccessStoriesGallery } from "@/components/sections/success-stories-gallery";
import { Reveal } from "@/components/shared/reveal";
import { PageShell } from "@/components/shared/page-shell";
import { pageHeroes } from "@/data/page-heroes";
import { getPageContent, getSuccessStories, getVisaTypes } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

const visaTypesFallback = {
  eyebrow: "Visa Types",
  title: "Explore the right visa pathway for your next chapter.",
  description:
    "Choose a category to view its benefits, document checklist, application process, and expert support options from Qatar.",
  heroImage: pageHeroes.visaTypes.image,
  heroAlt: pageHeroes.visaTypes.alt,
};

export async function generateMetadata(): Promise<Metadata> {
  const page = await getPageContent("visa-types", visaTypesFallback);
  return pageMetadata({
    title: page.title,
    description: page.description,
    path: "/visa-types",
    image: page.heroImage,
  });
}

const categoryIcons = {
  GraduationCap,
  BriefcaseBusiness,
  Plane,
  Users,
  BadgeCheck,
  HeartHandshake,
  ShieldCheck,
} as const;

export default async function VisaTypesPage() {
  const [visaCategories, page, visaStories] = await Promise.all([
    getVisaTypes(),
    getPageContent("visa-types", visaTypesFallback),
    getSuccessStories("visa"),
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
        path="/visa-types"
      >
        <div className="mb-10 max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-[#087d8c]">
            Visa Solutions
          </p>
          <h2 className="mt-3 text-4xl font-semibold text-[#073646]">
            Select a category to see full details
          </h2>
        </div>

        <div className="grid gap-7 md:grid-cols-2 xl:grid-cols-3">
          {visaCategories.map((category, index) => {
            const Icon = categoryIcons[category.icon as keyof typeof categoryIcons];

            return (
              <Reveal key={category.slug} delay={index * 0.06} className="h-full">
                <Link
                  href={`/visa-types/${category.slug}`}
                  className="group block h-full overflow-hidden rounded-[2rem] border border-[#073646]/10 bg-white shadow-[0_18px_50px_rgba(7,54,70,0.09)] transition duration-300 hover:-translate-y-2 hover:border-[#d4af37]/45 hover:shadow-[0_28px_70px_rgba(7,54,70,0.17)]"
                >
                  <div className="relative h-60 overflow-hidden">
                    <Image
                      src={category.image}
                      alt={category.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                      className="object-cover transition duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#073646]/80 via-[#073646]/10 to-transparent" />
                    <div className="absolute inset-x-5 bottom-5 flex items-end justify-between">
                      <span className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/25 bg-white/15 text-white backdrop-blur-md">
                        <Icon className="h-7 w-7" strokeWidth={1.8} />
                      </span>
                      <span className="text-sm font-semibold tracking-[0.2em] text-white/80">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>
                  </div>

                  <div className="bg-gradient-to-br from-white via-[#edf6f7] to-[#f8f2df] p-7">
                    <h3 className="text-3xl font-semibold text-[#073646]">
                      {category.title}
                    </h3>
                    <p className="mt-4 min-h-16 leading-7 text-slate-600">
                      {category.summary}
                    </p>
                    <div className="mt-7 flex items-center justify-between border-t border-[#073646]/10 pt-5">
                      <span className="text-sm font-semibold text-[#087d8c]">
                        View visa details
                      </span>
                      <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#073646] text-white transition group-hover:rotate-45 group-hover:bg-[#d4af37] group-hover:text-[#073646]">
                        <ArrowUpRight className="h-5 w-5" />
                      </span>
                    </div>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </PageShell>
      <SuccessStoriesGallery
        stories={visaStories}
        eyebrow="Visa Success Stories"
        title="Families and travellers who moved with confidence."
        description="Published visa stories from our admin desk, each linked to a destination country you can open anytime."
        ctaLabel="Book a consultation"
      />
      <SiteFooter />
    </>
  );
}
