import dynamic from "next/dynamic";
import Link from "next/link";
import {
  BadgeCheck,
  BriefcaseBusiness,
  Building2,
  ChevronRight,
  FileBadge2,
  GraduationCap,
  HeartHandshake,
  Plane,
  Scale,
  ShieldCheck,
  Users,
} from "lucide-react";

import {
  premiumFeatures as fallbackPremiumFeatures,
  processTimeline as fallbackProcessTimeline,
  faqs as fallbackFaqs,
  reasons as fallbackReasons,
  trustStats as fallbackTrustStats,
} from "@/data/site";
import {
  businessServiceCategories,
  businessServices,
} from "@/data/business-services";
import { FaqSection } from "@/components/sections/faq-section";
import { NewsInsightsSection } from "@/components/sections/news-insights-section";
import { CountryImageCard } from "@/components/shared/country-image-card";
import { HomeHeroBackground } from "@/components/shared/home-hero-background";
import { HomeHeroCopy } from "@/components/shared/home-hero-copy";
import { JsonLd } from "@/components/shared/json-ld";
import { QuickIntakeForm } from "@/components/shared/quick-intake-form";
import { HoverLift, Reveal } from "@/components/shared/reveal";
import { RotatingEarth } from "@/components/shared/rotating-earth";
import { SafeImage } from "@/components/shared/safe-image";
import {
  getBlogPosts,
  getGlobalContent,
  getHomeCountries,
  getServices,
  getSiteSetting,
  getSuccessStories,
  getTestimonials,
  getVisaTypes,
} from "@/lib/content";
import { DEFAULT_FALLBACK_IMAGE, serviceImageForIndex } from "@/lib/media";
import { faqJsonLd } from "@/lib/seo";

const SuccessStoriesGallery = dynamic(() =>
  import("@/components/sections/success-stories-gallery").then(
    (mod) => mod.SuccessStoriesGallery
  )
);
const StackingCards = dynamic(() =>
  import("@/components/shared/StackingCards").then((mod) => mod.StackingCards)
);

const visaCategoryIcons = {
  GraduationCap,
  BriefcaseBusiness,
  Plane,
  Users,
  BadgeCheck,
  HeartHandshake,
  ShieldCheck,
} as const;

const businessCategoryIcons = {
  "business-setup": Building2,
  "corporate-pro": FileBadge2,
  hr: Users,
  "intellectual-property": Scale,
  support: ShieldCheck,
  other: BriefcaseBusiness,
} as const;

const dualPillars = [
  {
    id: "visa-consultancy",
    eyebrow: "Visa Consultancy",
    title: "Global mobility from Qatar",
    description:
      "Study, work, visit, business travel, family, and long-term migration, with document strategy and expert consultation.",
    href: "/visa-types",
    cta: "Explore visa pathways",
    points: [
      "Country-specific visa guidance",
      "Embassy-ready document checklists",
      "Student, work, visit & PR support",
    ],
  },
  {
    id: "business-consultancy",
    eyebrow: "Business Consultancy",
    title: "Qatar company setup & corporate support",
    description:
      "Company formation, corporate PRO, HR, IP, and compliance, built for entrepreneurs and investors establishing in Qatar.",
    href: "/services#business-setup",
    cta: "Explore business services",
    points: [
      "WLL, QFC & free zone formation",
      "Corporate PRO & licensing",
      "HR, IP & compliance support",
    ],
  },
] as const;

function SectionTitle({
  eyebrow,
  title,
  description,
  light = false,
}: {
  eyebrow: string;
  title: string;
  description: string;
  light?: boolean;
}) {
  return (
    <Reveal className="max-w-2xl space-y-3" variant="blur">
      <p className={`type-eyebrow ${light ? "text-[#d4af37]" : "text-[#087d8c]"}`}>
        {eyebrow}
      </p>
      <h2
        className={`font-heading text-2xl sm:text-3xl md:text-4xl ${
          light ? "text-white" : "text-[#073646]"
        }`}
      >
        {title}
      </h2>
      <p className={`type-copy ${light ? "text-slate-200" : "text-slate-600"}`}>
        {description}
      </p>
    </Reveal>
  );
}

export async function HomePage() {
  const [
    globalContent,
    trustStats,
    visaCategories,
    homePreviewCountries,
    reasons,
    services,
    premiumFeatures,
    processTimeline,
    testimonials,
    successStories,
    blogPosts,
    faqs,
    homeHero,
  ] = await Promise.all([
    getGlobalContent(),
    getSiteSetting("trustStats", fallbackTrustStats),
    getVisaTypes(),
    getHomeCountries(),
    getSiteSetting("reasons", fallbackReasons),
    getServices(),
    getSiteSetting("premiumFeatures", fallbackPremiumFeatures),
    getSiteSetting("processTimeline", fallbackProcessTimeline),
    getTestimonials(),
    getSuccessStories(),
    getBlogPosts(),
    getSiteSetting("faqs", fallbackFaqs),
    getSiteSetting("homeHero", {
      image:
        "https://images.unsplash.com/photo-1509316785289-025f5b846b35?auto=format&fit=crop&w=1600&q=70",
      alt: "Golden desert dunes representing premium travel from Qatar",
    }),
  ]);
  const { siteConfig } = globalContent;

  // Landing always communicates dual offering, even if CMS still has older visa-only copy.
  const heroCopy = {
    title: "Global Visa Solutions & Business Setup in Qatar",
    description:
      "Professional visa assistance, business setup and corporate support for individuals, families and businesses from Qatar.",
  };

  const stackingServiceCards = services.map((service, index) => ({
    title: service.title,
    description: service.description,
    number: String(index + 1).padStart(2, "0"),
    image: serviceImageForIndex(index, service.image),
  }));

  const featuredBusinessServices = businessServiceCategories
    .filter((category) => category.id !== "other")
    .map((category) => {
      const sample = businessServices.find((service) => service.category === category.id);
      return {
        ...category,
        href: `/services#${category.id}`,
        sampleTitle: sample?.title,
        count: businessServices.filter((service) => service.category === category.id)
          .length,
      };
    });

  const whatsappLink = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
    "Hello, I want to discuss visa or business consultancy support."
  )}`;

  return (
    <div className="brand-surface min-w-0 overflow-x-clip text-[#073646]">
      <JsonLd data={faqJsonLd(faqs)} />
      <section className="hero-grid relative -mt-[var(--site-header-height)] min-h-[min(88svh,920px)] overflow-x-clip overflow-y-hidden pt-[var(--site-header-height)] sm:min-h-[min(100svh,920px)]">
        <HomeHeroBackground image={homeHero.image} alt={homeHero.alt} />
        <div className="mesh-overlay pointer-events-none absolute inset-0 opacity-10 sm:opacity-15" />
        <div className="relative mx-auto grid w-full max-w-7xl min-w-0 gap-4 px-4 pb-6 pt-3 sm:gap-12 sm:px-6 sm:pb-16 sm:pt-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-14 lg:px-8 lg:pb-20 lg:pt-12">
          <HomeHeroCopy
            title={heroCopy.title}
            description={heroCopy.description}
            whatsappLink={whatsappLink}
            trustStats={trustStats}
          />

          <Reveal
            delay={0.2}
            variant="scale"
            eager
            className="relative z-10 w-full min-w-0"
          >
            <div className="gold-glow teal-card w-full min-w-0 overflow-hidden rounded-[1.25rem] border border-[#d4af37]/25 shadow-[0_24px_60px_rgba(0,0,0,0.28)] sm:rounded-[2rem]">
              <div className="grid w-full min-w-0 gap-0 lg:grid-cols-[0.95fr_1.05fr]">
                {/* Same rotating-earth animation on mobile + desktop */}
                <div className="relative min-h-[168px] sm:min-h-72">
                  <RotatingEarth />
                </div>
                <div className="bg-white p-4 sm:p-6">
                  <QuickIntakeForm
                    sourcePage="/"
                    interest="Home page quick intake"
                    subject="Home Quick Intake, Free Consultation"
                    eyebrow="Quick Intake"
                    title="Start your free consultation"
                    submitLabel="Start Application"
                    footnote="Tell us if you need visa guidance, business setup, or both, our consultants will guide next steps."
                  />
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-b border-[#073646]/10 bg-[#041f29] text-white">
        <div className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
          <SectionTitle
            eyebrow="What We Do"
            title="One consultancy. Two powerful practice areas."
            description="Venture Visionary is not visa-only. We support global mobility and Qatar business growth with the same premium standard."
            light
          />
          <div className="mt-8 grid gap-4 sm:mt-10 lg:grid-cols-2 lg:gap-6">
            {dualPillars.map((pillar, index) => (
              <Reveal key={pillar.id} delay={index * 0.08} variant="scale">
                <Link
                  href={pillar.href}
                  className="group flex h-full flex-col rounded-[1.75rem] border border-white/12 bg-white/[0.04] p-6 transition hover:border-[#d4af37]/45 hover:bg-white/[0.07] sm:p-8"
                >
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#d4af37]">
                    {pillar.eyebrow}
                  </p>
                  <h3 className="mt-4 font-heading text-2xl text-white sm:text-3xl">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-7 text-slate-300 sm:text-base">
                    {pillar.description}
                  </p>
                  <ul className="mt-5 space-y-2">
                    {pillar.points.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2 text-sm text-slate-200"
                      >
                        <BadgeCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#d4af37]" />
                        {point}
                      </li>
                    ))}
                  </ul>
                  <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#f5dfa1] group-hover:text-white">
                    {pillar.cta}
                    <ChevronRight className="h-4 w-4 transition group-hover:translate-x-1" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section
        id="visa-consultancy"
        className="mx-auto w-full max-w-7xl scroll-mt-28 px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20"
      >
        <SectionTitle
          eyebrow="Visa Consultancy"
          title="Visa pathways mapped for clear next steps."
          description="Choose your purpose, study, work, visit, business travel, family, or long-term migration, and start with a clear consultation path."
        />
        <div className="mt-8 grid auto-rows-fr gap-4 sm:mt-10 sm:gap-5 md:grid-cols-2 xl:grid-cols-4">
          {visaCategories.map((category, index) => {
            const Icon =
              visaCategoryIcons[
                category.icon as keyof typeof visaCategoryIcons
              ];

            return (
              <HoverLift key={category.slug} lift={8} className="h-full">
                <Reveal delay={index * 0.07} variant="scale" className="h-full">
                  <Link
                    href={`/visa-types/${category.slug}`}
                    className="group visa-card-3d teal-card flex h-full flex-col rounded-[1.5rem] border border-[#073646]/8 bg-gradient-to-br from-white via-[#edf6f7] to-[#f8f2df] p-5 transition hover:border-[#d4af37]/45 sm:rounded-[2rem] sm:p-6"
                  >
                    <div className="relative z-10 flex items-start justify-between gap-4">
                      <div className="icon-orb flex h-12 w-12 items-center justify-center rounded-2xl border border-white/60 bg-white/75 text-[#087d8c] backdrop-blur sm:h-14 sm:w-14">
                        <Icon
                          className="h-6 w-6 sm:h-7 sm:w-7"
                          strokeWidth={2.1}
                        />
                      </div>
                      <span className="rounded-full border border-[#d4af37]/35 bg-white/60 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#073646]">
                        Visa
                      </span>
                    </div>

                    <div className="relative z-10 mt-5 sm:mt-6">
                      <p className="font-heading text-2xl leading-tight text-[#073646] sm:text-3xl">
                        {category.title}
                      </p>
                      <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-[15px]">
                        {category.summary}
                      </p>
                    </div>

                    <div className="relative z-10 mt-auto flex items-center justify-between pt-5 sm:pt-6">
                      <span className="text-sm font-semibold text-[#087d8c]">
                        Explore pathway
                      </span>
                      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#073646] text-white transition group-hover:bg-[#087d8c]">
                        <ChevronRight className="h-5 w-5" />
                      </span>
                    </div>
                  </Link>
                </Reveal>
              </HoverLift>
            );
          })}
        </div>
      </section>

      <section
        id="business-consultancy"
        className="border-y border-[#073646]/10 bg-[linear-gradient(180deg,#f7fbfc_0%,#eef5f7_100%)]"
      >
        <div className="mx-auto w-full max-w-7xl scroll-mt-28 px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
          <SectionTitle
            eyebrow="Business Consultancy"
            title="Qatar business setup, PRO, HR, and compliance, ready when you are."
            description="Company formation and corporate services for entrepreneurs and investors. Browse by category, then open the full service playbook."
          />
          <div className="mt-8 grid gap-4 sm:mt-10 md:grid-cols-2 xl:grid-cols-3">
            {featuredBusinessServices.map((category, index) => {
              const Icon = businessCategoryIcons[category.id];
              return (
                <HoverLift key={category.id} lift={7}>
                  <Reveal delay={index * 0.06} variant="scale">
                    <Link
                      href={category.href}
                      className="group flex h-full flex-col rounded-[1.75rem] border border-[#073646]/10 bg-white p-6 shadow-[0_16px_40px_rgba(7,54,70,0.06)] transition hover:border-[#d4af37]/45 sm:p-7"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#073646] text-[#f5dfa1]">
                          <Icon className="h-5 w-5" />
                        </span>
                        <span className="rounded-full border border-[#087d8c]/20 bg-[#087d8c]/8 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#087d8c]">
                          {category.count} services
                        </span>
                      </div>
                      <h3 className="mt-5 font-heading text-xl text-[#073646] sm:text-2xl">
                        {category.label}
                      </h3>
                      <p className="mt-3 flex-1 text-sm leading-7 text-slate-600">
                        {category.description}
                      </p>
                      {category.sampleTitle ? (
                        <p className="mt-4 text-xs font-semibold uppercase tracking-[0.16em] text-[#087d8c]">
                          Includes {category.sampleTitle}
                        </p>
                      ) : null}
                      <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#073646] group-hover:text-[#087d8c]">
                        View category
                        <ChevronRight className="h-4 w-4 transition group-hover:translate-x-1" />
                      </span>
                    </Link>
                  </Reveal>
                </HoverLift>
              );
            })}
          </div>
          <div className="mt-8 flex justify-center sm:mt-10">
            <HoverLift lift={4}>
              <Link
                href="/services"
                className="inline-flex rounded-full bg-[#073646] px-8 py-4 text-sm font-semibold text-white transition hover:bg-[#d4af37] hover:text-[#073646] sm:text-base"
              >
                View all visa & business services
              </Link>
            </HoverLift>
          </div>
        </div>
      </section>

      <section className="border-y border-[#073646]/10 bg-[#e8f1f4]/80">
        <div className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
          <SectionTitle
            eyebrow="Destination Focus"
            title="A quick preview of popular visa destinations."
            description="We show a small selection on the home page. Explore the full world gallery on the countries page, same beautiful card style for every country."
          />
          <div className="mt-8 grid grid-cols-2 gap-3 sm:mt-10 sm:gap-5 md:grid-cols-2 xl:grid-cols-4">
            {homePreviewCountries.map((country, index) => (
              <HoverLift key={country.slug} lift={7}>
                <Reveal delay={index * 0.07} variant="scale">
                  <CountryImageCard
                    name={country.name}
                    image={country.image}
                    subtitle={country.imageLabel}
                    href={`/countries/${country.slug}`}
                    heightClass="h-44 sm:h-64"
                  />
                </Reveal>
              </HoverLift>
            ))}
          </div>
          <div className="mt-8 flex justify-center sm:mt-10">
            <HoverLift lift={4}>
              <Link
                href="/countries#explore-countries"
                className="inline-flex w-full rounded-full bg-[#073646] px-8 py-4 text-center text-sm font-semibold text-white transition hover:bg-[#d4af37] hover:text-[#073646] sm:w-auto sm:text-base"
              >
                Explore Now, All Countries
              </Link>
            </HoverLift>
          </div>
        </div>
      </section>

      <SuccessStoriesGallery
        stories={successStories}
        eyebrow="Our Success Stories"
        title="Real journeys. New destinations. Life-changing moments."
        description="Visa approvals and business launches, meet some of the people who moved forward with clear guidance from our Doha team."
      />

      <section className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <SectionTitle
          eyebrow="Why Choose Us"
          title="Built around what a premium consultancy must communicate clearly."
          description="The visual system balances trust, speed, professionalism, and conversion-led messaging without looking generic."
        />
        <div className="mt-8 grid gap-3 sm:grid-cols-2 sm:gap-4">
          {reasons.map((reason, index) => (
            <Reveal key={`${reason}-${index}`} delay={index * 0.05} variant="left">
              <HoverLift lift={4}>
                <div className="teal-card rounded-2xl p-4 text-sm text-[#073646] sm:rounded-3xl sm:p-5 sm:text-base">
                  {reason}
                </div>
              </HoverLift>
            </Reveal>
          ))}
        </div>
      </section>

      <StackingCards
        cards={stackingServiceCards}
        eyebrow="Premium Services"
        title="Visa and business support in one stacked experience"
      />

      <section className="border-y border-[#073646]/10 bg-[#073646] text-white">
        <div className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
          <SectionTitle
            eyebrow="Premium Experience"
            title="Priority handling and process clarity for visas and business setup."
            description="Expert consultation, document readiness, corporate support, and end-to-end reassurance, presented with the polish clients expect from a premium Qatar consultancy."
            light
          />
          <div className="mt-8 grid gap-5 sm:mt-10 lg:grid-cols-[0.9fr_1.1fr]">
            <Reveal
              className="rounded-[1.5rem] border border-white/10 bg-white/5 p-5 sm:rounded-[2rem] sm:p-8"
              variant="left"
            >
              <p className="type-eyebrow text-[#d4af37]">Premium Features</p>
              <div className="mt-5 space-y-3">
                {premiumFeatures.map((feature) => (
                  <div
                    key={feature}
                    className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-100 sm:text-base"
                  >
                    {feature}
                  </div>
                ))}
              </div>
            </Reveal>
            <Reveal delay={0.1} className="space-y-4" variant="right">
              <div className="rounded-[1.5rem] border border-white/10 bg-white/5 p-5 sm:rounded-[2rem] sm:p-8">
                <p className="type-eyebrow text-[#d4af37]">Process Clarity</p>
                <div className="mt-5 space-y-3">
                  {processTimeline.map((item) => (
                    <div
                      key={item.title}
                      className="flex items-start justify-between gap-4 rounded-2xl border border-white/10 bg-black/20 px-4 py-3"
                    >
                      <div>
                        <p className="text-xs uppercase tracking-[0.2em] text-[#f5dfa1]">
                          {item.week}
                        </p>
                        <p className="mt-1 font-semibold text-white">{item.title}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                {testimonials.slice(0, 2).map((item) => (
                  <div
                    key={item.name}
                    className="rounded-[1.5rem] border border-white/10 bg-white/5 p-5"
                  >
                    <div className="relative mb-5 h-16 w-16 overflow-hidden rounded-full border border-white/10 bg-white/10 sm:h-20 sm:w-20">
                      <SafeImage
                        src={item.image || DEFAULT_FALLBACK_IMAGE}
                        alt={item.name}
                        fill
                        className="object-cover"
                        sizes="80px"
                      />
                    </div>
                    <p className="text-sm leading-7 text-slate-200">“ {item.quote} ”</p>
                    <p className="mt-4 font-semibold text-white">{item.name}</p>
                    <p className="text-sm text-[#f5dfa1]">{item.role}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <NewsInsightsSection articles={blogPosts} />

      <FaqSection faqs={faqs} whatsappNumber={siteConfig.whatsappNumber} />
    </div>
  );
}
