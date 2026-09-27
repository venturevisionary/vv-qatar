"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  CheckCircle2,
  Clock3,
  FileText,
  MessageCircle,
  Phone,
  Plane,
} from "lucide-react";

import { CountryImageCard } from "@/components/shared/country-image-card";
import { FlagBadge } from "@/components/shared/flag-badge";
import { QuickIntakeForm } from "@/components/shared/quick-intake-form";
import { Reveal } from "@/components/shared/reveal";
import { SuccessStoriesGallery } from "@/components/sections/success-stories-gallery";
import {
  CONTINENT_META,
  countriesHrefForContinent,
  type ContinentId,
} from "@/lib/continents";
import type { DirectoryCountry } from "@/lib/countries";
import { isWikimediaImage } from "@/lib/country-images";
import type { SuccessStory } from "@/data/success-stories";

type RelatedCountry = Pick<
  DirectoryCountry,
  "slug" | "name" | "image" | "imageLabel"
>;

type CountryDetailViewProps = {
  country: DirectoryCountry;
  contact: {
    whatsappNumber: string;
    phoneNumber: string;
  };
  continent?: ContinentId | null;
  relatedCountries?: RelatedCountry[];
  successStories?: SuccessStory[];
};

function getCountryVisaContent(country: DirectoryCountry) {
  const defaultSubmissionDocs = [
    "Passport (valid 6+ months from travel)",
    "Filled application form",
    "Appointment letter",
    "6-month bank statement showing salary transfer",
    "Valid Qatar ID",
    "Passport-size photo (white background)",
    "NOC from employer mentioning salary",
    "Company computer card",
    "Trade license (if business owner)",
    "Marriage / birth certificate (if applicable)",
    "Sponsorship letter (if applicable)",
    "Previous rejection letters (if any)",
  ];
  const defaultSteps = [
    {
      title: "Complete the Application Form",
      description:
        "Fill the destination application accurately with your travel purpose and personal details.",
    },
    {
      title: "Gather Required Documents",
      description:
        "Collect passport, ID, bank statements, photos, and supporting papers from our checklist.",
    },
    {
      title: "Submit Your Application",
      description:
        "Submit the completed file to the relevant visa application center or embassy channel.",
    },
    {
      title: "Attend Appointment / Biometrics",
      description:
        "Attend your scheduled appointment when required for biometrics or document verification.",
    },
    {
      title: "Wait for Processing",
      description:
        "Allow the embassy or VAC to process your case while we help you track updates.",
    },
    {
      title: "Collect Your Visa",
      description: "Once approved, collect your passport or receive delivery confirmation.",
    },
  ];
  const defaultFaqs = [
    {
      question: `Who needs a visa to travel to ${country.name} from Qatar?`,
      answer: `It depends on your nationality. Most Qatar residents need a visa or ETA for ${country.name}, while a few nationalities may be exempt.`,
    },
    {
      question: `How long does it take to get a ${country.name} visa from Qatar?`,
      answer:
        "Typical processing is around 3–4 weeks, but peak seasons and incomplete documents can extend the timeline.",
    },
    {
      question: "What documents are required?",
      answer:
        "Core documents usually include passport, Qatar ID, application form, photos, bank statements, and travel-purpose supporting papers.",
    },
    {
      question: "Can I track my application?",
      answer:
        "Yes. Most destinations allow online tracking through the embassy or visa application center portal.",
    },
  ];

  return {
    badge: "Most Popular",
    heroTitle: `Get ${country.name} Visa from Qatar Effortlessly`,
    intro:
      country.overview ??
      `Are you planning to apply for a ${country.name} visa from Qatar? Get expert guidance, document support, and appointment help with Venture Visionary.`,
    visaType: "Multiple Entry",
    stayDuration: "Up to 180 Days",
    processingTime: country.processingTime ?? "3 - 4 Weeks",
    whoNeeds: {
      resident: `If you are a Qatar resident, visa requirements for ${country.name} depend on your nationality and passport. Contact our consultants to confirm whether you need a visa, ETA, or visa-on-arrival support.`,
      citizen: `Qatar citizens may have different entry rules for ${country.name}. Always verify current passport privileges, ETA requirements, and stay limits before booking travel.`,
    },
    visaTypes: [
      {
        title: `${country.name} Tourist / Visit Visa`,
        description: `Short-stay travel for tourism, family visits, and leisure. Ideal for Qatar-based applicants planning a holiday or personal trip to ${country.name}.`,
      },
      {
        title: `${country.name} Business Visa`,
        description: `Purpose-driven short stays for meetings, conferences, and commercial travel. Supporting documents typically include invitation letters and company papers.`,
      },
    ],
    processingNote:
      country.visaRequirements ??
      `Processing time for a ${country.name} visa from Qatar varies by category, season, and embassy workload. Most standard files take about 3–4 weeks after submission and biometrics (where required).`,
    processingDocs: [
      "Passport Copy",
      "Qatar ID Copy",
      "Filled Questionnaire",
    ],
    submissionDocs:
      country.documentsRequired && country.documentsRequired.length > 0
        ? country.documentsRequired
        : defaultSubmissionDocs,
    steps:
      country.processSteps && country.processSteps.length > 0
        ? country.processSteps
        : defaultSteps,
    faqs: country.faqs && country.faqs.length > 0 ? country.faqs : defaultFaqs,
  };
}

export function CountryDetailView({
  country,
  contact,
  continent = null,
  relatedCountries = [],
  successStories = [],
}: CountryDetailViewProps) {
  const content = getCountryVisaContent(country);
  const [audience, setAudience] = useState<"resident" | "citizen">("resident");
  const [openFaq, setOpenFaq] = useState(0);

  const whatsappLink = `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(
    `Hello, I want help with a ${country.name} visa from Qatar.`
  )}`;
  const continentLabel = continent ? CONTINENT_META[continent].label : null;
  const continentHref = countriesHrefForContinent(continent);

  return (
    <div className="brand-surface min-w-0 overflow-x-clip text-[#073646]">
      {/* Hero */}
      <section className="relative isolate -mt-[var(--site-header-height)] overflow-x-clip overflow-y-hidden pt-[var(--site-header-height)]">
        <div className="absolute inset-0">
          <Image
            src={country.image}
            alt={`${country.name} visa destination`}
            fill
            priority
            unoptimized={isWikimediaImage(country.image)}
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-[#041820]/78" />
          <div className="mesh-overlay absolute inset-0 opacity-20" />
        </div>

        <div className="relative mx-auto grid max-w-7xl gap-10 px-4 py-14 text-white sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:px-8 lg:py-24">
          <Reveal eager>
            <nav className="flex flex-wrap items-center gap-2 text-xs text-slate-300">
              <Link href="/" className="hover:text-white">
                Home
              </Link>
              <span>/</span>
              <Link href="/countries" className="hover:text-white">
                Countries
              </Link>
              {continentLabel ? (
                <>
                  <span>/</span>
                  <Link href={continentHref} className="hover:text-white">
                    {continentLabel}
                  </Link>
                </>
              ) : null}
              <span>/</span>
              <span>{country.name} Visa From Qatar</span>
            </nav>

            <div className="mt-6 inline-flex items-center gap-2.5 rounded-full border border-[#d4af37]/40 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-[#f5dfa1]">
              <FlagBadge
                src={country.flagImage}
                alt=""
                size="sm"
                className="border-white/40"
              />
              {content.badge}
            </div>

            <h1 className="mt-6 max-w-3xl text-5xl font-semibold tracking-tight sm:text-6xl">
              {content.heroTitle}
            </h1>

            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              {[
                { label: "Visa type", value: content.visaType, icon: Plane },
                { label: "Stay duration", value: content.stayDuration, icon: Clock3 },
                {
                  label: "Processing time",
                  value: content.processingTime,
                  icon: FileText,
                },
              ].map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur"
                >
                  <div className="flex items-center gap-2 text-[#f5dfa1]">
                    <item.icon className="h-4 w-4" />
                    <p className="text-[11px] uppercase tracking-[0.2em]">{item.label}</p>
                  </div>
                  <p className="mt-2 text-lg font-semibold">{item.value}</p>
                </div>
              ))}
            </div>

            <p className="mt-6 max-w-2xl text-base leading-8 text-slate-100">
              {content.intro}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={`tel:${contact.phoneNumber}`}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 font-semibold text-[#073646] transition hover:bg-[#d4af37]"
              >
                <Phone className="h-4 w-4" />
                Call Now
              </a>
              <a
                href={whatsappLink}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 py-3 font-semibold text-white transition hover:border-[#d4af37] hover:text-[#f5dfa1]"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp Us
              </a>
            </div>
          </Reveal>

          <Reveal eager delay={0.12}>
            <div className="gold-glow rounded-[2rem] border border-white/15 bg-white p-6 text-[#073646] shadow-2xl">
              <QuickIntakeForm
                sourcePage={`/countries/${country.slug}`}
                interest={`${country.name} visa consultation`}
                subject={`Country Quick Intake — ${country.name}`}
                eyebrow="Quick Intake"
                title={`Apply for ${country.name} Visa`}
                description="Start your application in under a minute"
                submitLabel="Start Application"
                footnote=""
                showLegalNote
                variant="card"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Sticky section nav */}
      <section className="sticky top-[73px] z-30 border-b border-[#073646]/10 bg-[#f7fbfc]/92 backdrop-blur">
        <div className="mx-auto flex max-w-7xl gap-2 overflow-x-auto px-6 py-4 lg:px-8">
          {[
            { id: "eligibility", label: "Who Needs a Visa" },
            { id: "visa-types", label: "Visa Types" },
            { id: "processing", label: "Processing Time" },
            { id: "documents", label: "Documents" },
            { id: "steps", label: "How to Apply" },
            { id: "faq", label: "FAQ" },
          ].map((tab) => (
            <a
              key={tab.id}
              href={`#${tab.id}`}
              className="shrink-0 rounded-full border border-[#073646]/10 bg-white px-4 py-2 text-xs font-semibold text-[#073646] transition hover:border-[#d4af37]/50 hover:bg-[#073646] hover:text-white"
            >
              {tab.label}
            </a>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl space-y-8 px-6 py-12 lg:px-8">
        <Reveal>
          <div id="eligibility" className="teal-card rounded-[2rem] p-8">
            <h2 className="text-3xl font-semibold text-[#073646]">
              Who Needs a Visa To Travel to {country.name} From Qatar
            </h2>
            <div className="mt-6 flex gap-2">
              {(
                [
                  ["resident", "Qatar Resident"],
                  ["citizen", "Qatar Citizen"],
                ] as const
              ).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setAudience(key)}
                  className={`rounded-full px-5 py-2 text-sm font-semibold transition ${
                    audience === key
                      ? "bg-[#073646] text-white"
                      : "border border-[#073646]/10 bg-white text-[#073646]"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
            <p className="mt-6 max-w-4xl leading-8 text-slate-700">
              {audience === "resident"
                ? content.whoNeeds.resident
                : content.whoNeeds.citizen}
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.05}>
          <div id="visa-types" className="teal-card rounded-[2rem] p-8">
            <h2 className="text-3xl font-semibold text-[#073646]">
              Types of {country.name} Visas Based on Travel Purpose
            </h2>
            <div className="mt-6 grid gap-5 md:grid-cols-2">
              {content.visaTypes.map((visa) => (
                <div
                  key={visa.title}
                  className="rounded-[1.5rem] border border-[#073646]/10 bg-white p-6"
                >
                  <h3 className="text-2xl font-semibold text-[#073646]">{visa.title}</h3>
                  <p className="mt-3 leading-7 text-slate-600">{visa.description}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div id="processing" className="teal-card rounded-[2rem] p-8">
            <h2 className="text-3xl font-semibold text-[#073646]">
              Processing Time for {country.name} Visa From Qatar
            </h2>
            <p className="mt-5 max-w-4xl leading-8 text-slate-700">
              {content.processingNote}
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div id="documents" className="teal-card rounded-[2rem] p-8">
            <h2 className="text-3xl font-semibold text-[#073646]">
              Required Documents for {country.name} Visa Application From Qatar
            </h2>

            <h3 className="mt-8 text-xl font-semibold text-[#087d8c]">
              Required Documents for Application Processing
            </h3>
            <div className="mt-4 grid gap-4 sm:grid-cols-3">
              {content.processingDocs.map((doc) => (
                <div
                  key={doc}
                  className="rounded-2xl border border-[#073646]/10 bg-white p-5"
                >
                  <CheckCircle2 className="h-5 w-5 text-[#087d8c]" />
                  <p className="mt-3 font-semibold text-[#073646]">{doc}</p>
                </div>
              ))}
            </div>

            <h3 className="mt-10 text-xl font-semibold text-[#087d8c]">
              Required Documents for Application Submission
            </h3>
            <div className="mt-4 grid gap-3 md:grid-cols-2">
              {content.submissionDocs.map((doc) => (
                <div
                  key={doc}
                  className="flex items-start gap-3 rounded-2xl border border-[#073646]/8 bg-white/80 px-4 py-4"
                >
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#d4af37]" />
                  <p className="text-sm leading-6 text-slate-700">{doc}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.12}>
          <div id="steps" className="teal-card rounded-[2rem] p-8">
            <h2 className="text-3xl font-semibold text-[#073646]">
              Applying for {country.name} Visa From Qatar
            </h2>
            <div className="mt-8 space-y-4">
              {content.steps.map((step, index) => (
                <div
                  key={step.title}
                  className="grid gap-4 rounded-[1.5rem] border border-[#073646]/10 bg-white p-5 md:grid-cols-[72px_1fr]"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#073646] text-lg font-semibold text-white">
                    {String(index + 1).padStart(2, "0")}
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-[#073646]">
                      Step {index + 1}: {step.title}
                    </h3>
                    <p className="mt-2 leading-7 text-slate-600">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.14}>
          <div id="faq" className="teal-card rounded-[2rem] p-8">
            <h2 className="text-3xl font-semibold text-[#073646]">
              Frequently Asked Questions
            </h2>
            <p className="mt-3 max-w-3xl text-slate-600">
              Common questions about applying for a {country.name} visa from Qatar.
            </p>
            <div className="mt-8 space-y-3">
              {content.faqs.map((faq, index) => {
                const open = openFaq === index;
                return (
                  <div
                    key={faq.question}
                    className="overflow-hidden rounded-2xl border border-[#073646]/10 bg-white"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(open ? -1 : index)}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                    >
                      <span className="font-semibold text-[#073646]">{faq.question}</span>
                      <span className="text-[#087d8c]">{open ? "−" : "+"}</span>
                    </button>
                    {open ? (
                      <p className="border-t border-[#073646]/8 px-5 py-4 leading-7 text-slate-600">
                        {faq.answer}
                      </p>
                    ) : null}
                  </div>
                );
              })}
            </div>
          </div>
        </Reveal>

        {successStories.length > 0 ? (
          <div className="relative left-1/2 w-screen max-w-[100vw] -translate-x-1/2 overflow-x-clip">
            <SuccessStoriesGallery
              stories={successStories}
              eyebrow={`${country.name} Success Stories`}
              title={`Clients who moved forward with ${country.name}.`}
              description={`Real journeys tied to ${country.name} from our admin desk — the same stories you publish for this destination.`}
              ctaHref="/contact"
              ctaLabel="Start your story"
            />
          </div>
        ) : null}

        {relatedCountries.length > 0 ? (
          <Reveal delay={0.15}>
            <div id="related" className="teal-card rounded-[2rem] p-8">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#087d8c]">
                    {continentLabel ?? "Destinations"}
                  </p>
                  <h2 className="mt-2 text-3xl font-semibold text-[#073646]">
                    {continentLabel
                      ? `More countries in ${continentLabel}`
                      : "More visa destinations"}
                  </h2>
                  <p className="mt-2 max-w-2xl text-sm leading-7 text-slate-600">
                    Stay in this continent, or browse the full world directory anytime.
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {continent ? (
                    <Link
                      href={continentHref}
                      className="rounded-full border border-[#073646]/12 bg-white px-4 py-2 text-sm font-semibold text-[#073646] transition hover:border-[#d4af37]"
                    >
                      View all in {continentLabel}
                    </Link>
                  ) : null}
                  <Link
                    href="/countries"
                    className="rounded-full bg-[#073646] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#087d8c]"
                  >
                    Show all countries
                  </Link>
                </div>
              </div>

              <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
                {relatedCountries.map((item) => (
                  <CountryImageCard
                    key={item.slug}
                    name={item.name}
                    image={item.image}
                    subtitle={item.imageLabel}
                    href={`/countries/${item.slug}`}
                  />
                ))}
              </div>
            </div>
          </Reveal>
        ) : null}

        <Reveal delay={0.16}>
          <div className="rounded-[2rem] bg-[#073646] p-8 text-white md:p-12">
            <h2 className="max-w-3xl text-4xl font-semibold">
              Ready to embark on your journey to {country.name}?
            </h2>
            <p className="mt-4 max-w-2xl leading-8 text-slate-200">
              Let Venture Visionary guide your {country.name} visa file from checklist
              to submission — with clear timelines and WhatsApp support.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/eligibility"
                className="rounded-full bg-[#d4af37] px-6 py-3 text-center font-semibold text-[#073646]"
              >
                Get Started Today
              </Link>
              <Link
                href={`/embassies/${country.slug}`}
                className="rounded-full border border-white/20 px-6 py-3 text-center font-semibold text-white hover:border-[#d4af37] hover:text-[#f5dfa1]"
              >
                View {country.name} Embassy Info
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
