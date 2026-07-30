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
import { SuccessStoriesGallery } from "@/components/sections/success-stories-gallery";
import { CountryImageCard } from "@/components/shared/country-image-card";
import { HomeHeroBackground } from "@/components/shared/home-hero-background";
import { Reveal } from "@/components/shared/reveal";
import { RotatingEarth } from "@/components/shared/rotating-earth";
import {
  StackingCards,
} from "@/components/shared/StackingCards";
import {
  getGlobalContent,
  getHomeCountries,
  getPageContent,
  getServices,
  getSiteSetting,
  getSuccessStories,
  getTestimonials,
  getVisaTypes,
} from "@/lib/content";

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
    <div className="max-w-2xl space-y-3">
      <p
        className={`text-sm font-semibold uppercase tracking-[0.3em] ${
          light ? "text-[#d4af37]" : "text-[#087d8c]"
        }`}
      >
        {eyebrow}
      </p>
      <h2
        className={`text-3xl font-semibold tracking-tight sm:text-4xl ${
          light ? "text-white" : "text-[#073646]"
        }`}
      >
        {title}
      </h2>
      <p
        className={`text-base leading-7 ${
          light ? "text-slate-200" : "text-slate-600"
        }`}
      >
        {description}
      </p>
    </div>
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
        <div className="mx-auto grid w-full max-w-7xl gap-12 px-6 py-20 lg:grid-cols-[1.15fr_0.85fr] lg:px-8 lg:py-24">
          <Reveal className="relative z-10 max-w-3xl space-y-8">
            <div className="inline-flex items-center rounded-full border border-[#d4af37]/40 bg-white/10 px-4 py-2 text-sm text-[#f4e1a1]">
              {homePage.eyebrow}
            </div>

            <div className="space-y-5">
              <h1 className="max-w-4xl text-5xl font-semibold tracking-tight text-white sm:text-6xl">
                {homePage.title}
              </h1>
              <p className="max-w-2xl text-lg leading-8 text-slate-100">
                {homePage.description}
              </p>
            </div>

            <div className="flex flex-col gap-4 sm:flex-row">
              <Link
                href="/eligibility"
                className="rounded-full bg-[#087d8c] px-6 py-3 text-center font-semibold text-white transition hover:bg-[#d4af37] hover:text-[#073646]"
              >
                Check Visa Eligibility
              </Link>
              <Link
                href={whatsappLink}
                className="rounded-full border border-white/20 px-6 py-3 text-center font-semibold text-white transition hover:border-[#d4af37] hover:bg-white/10 hover:text-[#f4e1a1]"
              >
                Chat With Visa Expert
              </Link>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {trustStats.map((stat, index) => (
                <Reveal
                  key={stat.label}
                  delay={index * 0.08}
                  className="rounded-2xl border border-white/10 bg-white/10 p-4 backdrop-blur"
                >
                  <p className="text-2xl font-semibold text-white">{stat.value}</p>
                  <p className="mt-1 text-sm text-slate-200">{stat.label}</p>
                </Reveal>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.15} className="relative z-10">
            <div className="gold-glow teal-card overflow-hidden rounded-[2rem]">
              <div className="grid gap-0 lg:grid-cols-[0.95fr_1.05fr]">
                <div className="relative min-h-72">
                  <RotatingEarth />
                </div>
                <div className="space-y-5 bg-white p-6">
                  <div>
                    <p className="text-sm uppercase tracking-[0.25em] text-[#087d8c]">
                      Quick Intake
                    </p>
                    <h2 className="mt-2 text-3xl font-semibold text-[#073646]">
                      Start your free consultation
                    </h2>
                  </div>

                  <div className="grid gap-4">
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
                    Ready for `react-hook-form`, Zod validation, CRM storage, and GTM lead
                    tracking in the next backend slice.
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-6 py-20 lg:px-8">
        <SectionTitle
          eyebrow="Core Scope"
          title="Seven visa categories mapped for high-intent conversion journeys."
          description="The content structure is built around how clients actually search: country, purpose, document readiness, and consultation urgency."
        />
        <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {visaCategories.map((category, index) => (
            <Reveal
              key={category.title}
              delay={index * 0.06}
              className="group visa-card-3d teal-card rounded-[2rem] border border-[#073646]/8 bg-gradient-to-br from-white via-[#edf6f7] to-[#f8f2df] p-6"
            >
              {(() => {
                const Icon =
                  visaCategoryIcons[
                    category.icon as keyof typeof visaCategoryIcons
                  ];

                return (
                  <>
                    <div className="relative z-10 flex items-start justify-between gap-4">
                      <div className="icon-orb flex h-14 w-14 items-center justify-center rounded-2xl border border-white/60 bg-white/75 text-[#087d8c] backdrop-blur">
                        <Icon className="h-7 w-7" strokeWidth={2.1} />
                      </div>
                      <span className="rounded-full border border-[#d4af37]/35 bg-white/60 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#073646]">
                        Premium
                      </span>
                    </div>

                    <div className="relative z-10 mt-6">
                      <p className="text-3xl font-semibold leading-tight text-[#073646]">
                        {category.title}
                      </p>
                      <p className="mt-3 text-[15px] leading-7 text-slate-600">
                        {category.summary}
                      </p>
                    </div>

                    <div className="relative z-10 mt-6 flex items-center justify-between">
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
          ))}
        </div>
      </section>

      <section className="border-y border-[#073646]/10 bg-white">
        <div className="mx-auto w-full max-w-7xl px-6 py-20 lg:px-8">
          <SectionTitle
            eyebrow="Destination Focus"
            title="A quick preview of popular visa destinations."
            description="We show a small selection on the home page. Explore the full world gallery on the countries page — same beautiful card style for every country."
          />
          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {homePreviewCountries.map((country, index) => (
              <Reveal key={country.slug} delay={index * 0.06}>
                <CountryImageCard
                  name={country.name}
                  image={country.image}
                  subtitle={country.imageLabel}
                  href={`/countries/${country.slug}`}
                  heightClass="h-64"
                />
              </Reveal>
            ))}
          </div>
          <div className="mt-10 flex justify-center">
            <Link
              href="/countries#explore-countries"
              className="rounded-full bg-[#073646] px-8 py-4 text-center text-base font-semibold text-white transition hover:bg-[#d4af37] hover:text-[#073646]"
            >
              Explore Now — All Countries
            </Link>
          </div>
        </div>
      </section>

      <SuccessStoriesGallery stories={successStories} />

      <section className="mx-auto w-full max-w-7xl px-6 py-20 lg:px-8">
        <Reveal>
          <SectionTitle
            eyebrow="Why Choose Us"
            title="Built around what a premium consultancy must communicate clearly."
            description="The visual system balances trust, speed, professionalism, and conversion-led messaging without looking generic."
          />
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {reasons.map((reason, index) => (
              <div
                key={`${reason}-${index}`}
                className="teal-card rounded-3xl p-5 text-[#073646]"
              >
                {reason}
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* GSAP scroll-pinned stacking cards — visaguy.qa style services */}
      <StackingCards
        cards={stackingServiceCards}
        eyebrow="Premium Services"
        title="Scroll through our stacked service experience"
      />

      <section className="border-y border-[#073646]/10 bg-[#073646] text-white">
        <div className="mx-auto w-full max-w-7xl px-6 py-20 lg:px-8">
          <SectionTitle
            eyebrow="Premium Experience"
            title="Priority service framing and process clarity lift trust instantly."
            description="These blocks mirror how strong visa brands present expert support, premium handling, and end-to-end reassurance."
            light
          />
          <div className="mt-10 grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
            <Reveal className="rounded-[2rem] border border-white/10 bg-white/5 p-8">
              <p className="text-sm uppercase tracking-[0.25em] text-[#d4af37]">
                Premium Features
              </p>
              <div className="mt-6 grid gap-4">
                {premiumFeatures.map((feature) => (
                  <div
                    key={feature}
                    className="rounded-2xl border border-white/10 bg-black/10 px-4 py-4"
                  >
                    {feature}
                  </div>
                ))}
              </div>
              <div className="mt-8 space-y-3">
                {processTimeline.map((item) => (
                  <div key={item.title} className="flex items-center justify-between gap-4">
                    <span className="text-sm text-slate-200">{item.title}</span>
                    <span className="rounded-full bg-[#d4af37] px-3 py-1 text-xs font-semibold text-[#073646]">
                      {item.week}
                    </span>
                  </div>
                ))}
              </div>
            </Reveal>

            <div className="grid gap-5 lg:grid-cols-3">
              {testimonials.map((testimonial, index) => (
                <Reveal
                  key={testimonial.name}
                  delay={index * 0.08}
                  className="rounded-3xl border border-white/10 bg-slate-950/80 p-6"
                >
                  <div className="relative mb-5 h-20 w-20 overflow-hidden rounded-full border border-white/10">
                    <Image
                      src={testimonial.image}
                      alt={testimonial.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <p className="text-base leading-7 text-slate-200">
                    &ldquo;{testimonial.quote}&rdquo;
                  </p>
                  <footer className="mt-5">
                    <p className="font-semibold text-white">{testimonial.name}</p>
                    <p className="text-sm text-[#d4af37]">{testimonial.role}</p>
                  </footer>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-6 py-20 lg:px-8">
        <SectionTitle
          eyebrow="FAQ Layer"
          title="FAQ content is already shaped for SEO and client reassurance."
          description="These blocks can later power FAQPage schema, destination-specific help content, and chatbot knowledge prompts."
        />
        <div className="mt-10 space-y-4">
          {faqs.map((faq, index) => (
            <Reveal
              key={faq.question}
              delay={index * 0.06}
              className="teal-card rounded-3xl p-6"
            >
              <p className="text-lg font-semibold text-[#073646]">{faq.question}</p>
              <p className="mt-3 max-w-4xl text-sm leading-7 text-slate-600">
                {faq.answer}
              </p>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
