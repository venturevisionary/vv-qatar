import Image from "next/image";
import Link from "next/link";
import {
  BadgeCheck,
  BriefcaseBusiness,
  ChevronRight,
  GraduationCap,
  HeartHandshake,
  Plane,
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
import { FaqSection } from "@/components/sections/faq-section";
import { NewsInsightsSection } from "@/components/sections/news-insights-section";
import { SuccessStoriesGallery } from "@/components/sections/success-stories-gallery";
import { CountryImageCard } from "@/components/shared/country-image-card";
import { HomeHeroBackground } from "@/components/shared/home-hero-background";
import { HomeHeroCopy } from "@/components/shared/home-hero-copy";
import { HoverLift, Reveal } from "@/components/shared/reveal";
import { RotatingEarth } from "@/components/shared/rotating-earth";
import {
  StackingCards,
} from "@/components/shared/StackingCards";
import {
  getBlogPosts,
  getGlobalContent,
  getHomeCountries,
  getPageContent,
  getServices,
  getSiteSetting,
  getSuccessStories,
  getTestimonials,
  getVisaTypes,
} from "@/lib/content";
import { blogArticles as fallbackBlogArticles } from "@/data/blog";

const visaCategoryIcons = {
  GraduationCap,
  BriefcaseBusiness,
  Plane,
  Users,
  BadgeCheck,
  HeartHandshake,
  ShieldCheck,
} as const;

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
    homePage,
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
    getBlogPosts(fallbackBlogArticles),
    getSiteSetting("faqs", fallbackFaqs),
    getSiteSetting("homeHero", {
      image:
        "https://images.unsplash.com/photo-1509316785289-025f5b846b35?auto=format&fit=crop&w=2200&q=88",
      alt: "Golden desert dunes representing premium travel from Qatar",
    }),
    getPageContent("home", {
      eyebrow: "Qatar-based visa, immigration, and education consultancy",
      title: "Premium visa guidance with a trustworthy digital experience.",
      description:
        "Venture Visionary combines clear visa pathways, professional document support, strong trust signals, and a future-ready eligibility journey.",
      heroImage:
        "https://images.unsplash.com/photo-1509316785289-025f5b846b35?auto=format&fit=crop&w=2200&q=88",
      heroAlt: "Golden desert dunes representing premium travel from Qatar",
    }),
  ]);
  const { siteConfig } = globalContent;
  const stackingServiceCards = services.map((service, index) => ({
    title: service.title,
    description: service.description,
    number: String(index + 1).padStart(2, "0"),
    image: service.image,
  }));

  const whatsappLink = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
    "Hello, I want to discuss my visa eligibility."
  )}`;

  return (
    <div className="brand-surface text-[#073646]">
      <section className="hero-grid relative overflow-hidden">
        <HomeHeroBackground image={homeHero.image} alt={homeHero.alt} />
        <div className="mesh-overlay absolute inset-0 opacity-15" />
        <div className="mx-auto grid w-full max-w-7xl gap-8 px-4 py-12 sm:gap-12 sm:px-6 sm:py-16 lg:grid-cols-[1.15fr_0.85fr] lg:px-8 lg:py-24">
          <HomeHeroCopy
            eyebrow={homePage.eyebrow}
            title={homePage.title}
            description={homePage.description}
            whatsappLink={whatsappLink}
            trustStats={trustStats}
          />

          <Reveal delay={0.2} variant="scale" eager className="relative z-10">
            <div className="gold-glow teal-card overflow-hidden rounded-[1.5rem] sm:rounded-[2rem]">
              <div className="grid gap-0 lg:grid-cols-[0.95fr_1.05fr]">
                <div className="relative hidden min-h-56 sm:block sm:min-h-72">
                  <RotatingEarth />
                </div>
                <div className="space-y-5 bg-white p-5 sm:p-6">
                  <div>
                    <p className="text-xs uppercase tracking-[0.25em] text-[#087d8c] sm:text-sm">
                      Quick Intake
                    </p>
                    <h2 className="mt-2 text-2xl font-semibold text-[#073646] sm:text-3xl">
                      Start your free consultation
                    </h2>
                  </div>

                  <div className="grid gap-3 sm:gap-4">
                    <input
                      className="rounded-2xl border border-[#073646]/10 bg-[#f7fbfc] px-4 py-3 text-sm outline-none placeholder:text-slate-500"
                      placeholder="Full name"
                    />
                    <input
                      className="rounded-2xl border border-[#073646]/10 bg-[#f7fbfc] px-4 py-3 text-sm outline-none placeholder:text-slate-500"
                      placeholder="Email address"
                    />
                    <input
                      className="rounded-2xl border border-[#073646]/10 bg-[#f7fbfc] px-4 py-3 text-sm outline-none placeholder:text-slate-500"
                      placeholder="Phone or WhatsApp number"
                    />
                    <button className="rounded-2xl bg-[#073646] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#d4af37] hover:text-[#073646]">
                      Start Application
                    </button>
                  </div>

                  <div className="rounded-2xl border border-[#087d8c]/15 bg-[#087d8c]/8 p-4 text-sm text-[#073646]">
                    Share your details and our visa experts will guide the next steps.
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <SectionTitle
          eyebrow="Core Scope"
          title="Seven visa categories mapped for high-intent conversion journeys."
          description="The content structure is built around how clients actually search: country, purpose, document readiness, and consultation urgency."
        />
        <div className="mt-8 grid gap-4 sm:mt-10 sm:gap-5 md:grid-cols-2 xl:grid-cols-4">
          {visaCategories.map((category, index) => (
            <HoverLift key={category.title} lift={8}>
              <Reveal
                delay={index * 0.07}
                variant="scale"
                className="group visa-card-3d teal-card h-full rounded-[1.5rem] border border-[#073646]/8 bg-gradient-to-br from-white via-[#edf6f7] to-[#f8f2df] p-5 sm:rounded-[2rem] sm:p-6"
              >
                {(() => {
                  const Icon =
                    visaCategoryIcons[
                      category.icon as keyof typeof visaCategoryIcons
                    ];

                  return (
                    <>
                      <div className="relative z-10 flex items-start justify-between gap-4">
                        <div className="icon-orb flex h-12 w-12 items-center justify-center rounded-2xl border border-white/60 bg-white/75 text-[#087d8c] backdrop-blur sm:h-14 sm:w-14">
                          <Icon className="h-6 w-6 sm:h-7 sm:w-7" strokeWidth={2.1} />
                        </div>
                        <span className="rounded-full border border-[#d4af37]/35 bg-white/60 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#073646]">
                          Premium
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

                      <div className="relative z-10 mt-5 flex items-center justify-between sm:mt-6">
                        <span className="text-sm font-semibold text-[#087d8c]">
                          Explore pathway
                        </span>
                        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#073646] text-white transition group-hover:bg-[#087d8c]">
                          <ChevronRight className="h-5 w-5" />
                        </span>
                      </div>
                    </>
                  );
                })()}
              </Reveal>
            </HoverLift>
          ))}
        </div>
      </section>

      <section className="border-y border-[#073646]/10 bg-[#e8f1f4]/80">
        <div className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
          <SectionTitle
            eyebrow="Destination Focus"
            title="A quick preview of popular visa destinations."
            description="We show a small selection on the home page. Explore the full world gallery on the countries page — same beautiful card style for every country."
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
                Explore Now — All Countries
              </Link>
            </HoverLift>
          </div>
        </div>
      </section>

      <SuccessStoriesGallery stories={successStories} />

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

      {/* GSAP scroll-pinned stacking cards — visaguy.qa style services */}
      <StackingCards
        cards={stackingServiceCards}
        eyebrow="Premium Services"
        title="Scroll through our stacked service experience"
      />

      <section className="border-y border-[#073646]/10 bg-[#073646] text-white">
        <div className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
          <SectionTitle
            eyebrow="Premium Experience"
            title="Priority service framing and process clarity lift trust instantly."
            description="These blocks mirror how strong visa brands present expert support, premium handling, and end-to-end reassurance."
            light
          />
          <div className="mt-8 grid gap-5 sm:mt-10 lg:grid-cols-[0.9fr_1.1fr]">
            <Reveal className="rounded-[1.5rem] border border-white/10 bg-white/5 p-5 sm:rounded-[2rem] sm:p-8" variant="left">
              <p className="text-xs uppercase tracking-[0.25em] text-[#d4af37] sm:text-sm">
                Premium Features
              </p>
              <div className="mt-5 grid gap-3 sm:mt-6 sm:gap-4">
                {premiumFeatures.map((feature, index) => (
                  <Reveal key={feature} delay={0.05 * index} variant="up">
                    <div className="rounded-2xl border border-white/10 bg-black/10 px-4 py-3 text-sm sm:py-4 sm:text-base">
                      {feature}
                    </div>
                  </Reveal>
                ))}
              </div>
              <div className="mt-6 space-y-3 sm:mt-8">
                {processTimeline.map((item, index) => (
                  <Reveal key={item.title} delay={0.06 * index} variant="right">
                    <div className="flex items-center justify-between gap-4">
                      <span className="text-sm text-slate-200">{item.title}</span>
                      <span className="shrink-0 rounded-full bg-[#d4af37] px-3 py-1 text-xs font-semibold text-[#073646]">
                        {item.week}
                      </span>
                    </div>
                  </Reveal>
                ))}
              </div>
            </Reveal>

            <div className="grid gap-4 sm:gap-5 md:grid-cols-2 lg:grid-cols-3">
              {testimonials.map((testimonial, index) => (
                <HoverLift key={testimonial.name} lift={6}>
                  <Reveal
                    delay={index * 0.09}
                    variant="scale"
                    className="h-full rounded-3xl border border-white/10 bg-slate-950/80 p-5 sm:p-6"
                  >
                    <div className="relative mb-5 h-16 w-16 overflow-hidden rounded-full border border-white/10 sm:h-20 sm:w-20">
                      <Image
                        src={testimonial.image}
                        alt={testimonial.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <p className="text-sm leading-7 text-slate-200 sm:text-base">
                      &ldquo;{testimonial.quote}&rdquo;
                    </p>
                    <footer className="mt-5">
                      <p className="font-semibold text-white">{testimonial.name}</p>
                      <p className="text-sm text-[#d4af37]">{testimonial.role}</p>
                    </footer>
                  </Reveal>
                </HoverLift>
              ))}
            </div>
          </div>
        </div>
      </section>

      <NewsInsightsSection articles={blogPosts} />

      <FaqSection faqs={faqs} whatsappNumber={siteConfig.whatsappNumber} />
    </div>
  );
}
