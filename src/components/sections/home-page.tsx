import Link from "next/link";

import {
  destinations,
  faqs,
  reasons,
  serviceSteps,
  siteConfig,
  testimonials,
  trustStats,
  visaCategories,
} from "@/data/site";

function SectionTitle({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className="max-w-2xl space-y-3">
      <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">
        {eyebrow}
      </p>
      <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
        {title}
      </h2>
      <p className="text-base leading-7 text-slate-300">{description}</p>
    </div>
  );
}

export function HomePage() {
  const whatsappLink = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
    "Hello, I want to discuss my visa eligibility."
  )}`;

  return (
    <div className="bg-slate-950 text-white">
      <section className="hero-grid relative overflow-hidden">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-16 px-6 py-20 lg:flex-row lg:items-center lg:px-8 lg:py-24">
          <div className="max-w-3xl space-y-8">
            <div className="inline-flex items-center rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-sm text-cyan-200">
              Visa, Immigration, Education, and Destination Guidance
            </div>

            <div className="space-y-5">
              <h1 className="max-w-4xl text-5xl font-semibold tracking-tight text-white sm:text-6xl">
                Professional visa consulting platform built for trust, leads, and growth.
              </h1>
              <p className="max-w-2xl text-lg leading-8 text-slate-300">
                Senior-level product architecture for a Qatar-focused consultancy with
                structured country pages, lead capture, admin content control, and future
                AI eligibility support.
              </p>
            </div>

            <div className="flex flex-col gap-4 sm:flex-row">
              <Link
                href="/eligibility"
                className="rounded-full bg-cyan-400 px-6 py-3 text-center font-semibold text-slate-950 transition hover:bg-cyan-300"
              >
                Check Visa Eligibility
              </Link>
              <Link
                href={whatsappLink}
                className="rounded-full border border-white/15 px-6 py-3 text-center font-semibold text-white transition hover:border-cyan-300 hover:text-cyan-200"
              >
                Chat With Visa Expert
              </Link>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {trustStats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur"
                >
                  <p className="text-2xl font-semibold text-white">{stat.value}</p>
                  <p className="mt-1 text-sm text-slate-400">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="w-full max-w-xl rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-2xl shadow-cyan-950/40 backdrop-blur">
            <div className="space-y-5">
              <div>
                <p className="text-sm uppercase tracking-[0.25em] text-cyan-300">
                  Quick Intake
                </p>
                <h2 className="mt-2 text-2xl font-semibold text-white">
                  Start a free consultation
                </h2>
              </div>

              <div className="grid gap-4">
                <input
                  className="rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-sm outline-none ring-0 placeholder:text-slate-500"
                  placeholder="Full name"
                />
                <input
                  className="rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-sm outline-none ring-0 placeholder:text-slate-500"
                  placeholder="Email address"
                />
                <input
                  className="rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-sm outline-none ring-0 placeholder:text-slate-500"
                  placeholder="Phone or WhatsApp number"
                />
                <button className="rounded-2xl bg-white px-4 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-100">
                  Start Application
                </button>
              </div>

              <div className="rounded-2xl border border-cyan-400/20 bg-cyan-400/10 p-4 text-sm text-cyan-100">
                This section is ready to connect with `react-hook-form`, Zod validation,
                lead APIs, GTM events, and the future CRM inbox.
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-6 py-20 lg:px-8">
        <SectionTitle
          eyebrow="Core Scope"
          title="Seven visa categories supported from the first release."
          description="The content architecture is designed around high-intent destination and visa journeys so public SEO pages and admin-managed content stay aligned."
        />
        <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {visaCategories.map((category) => (
            <div
              key={category}
              className="rounded-3xl border border-white/10 bg-white/5 p-6 transition hover:-translate-y-1 hover:border-cyan-300/40 hover:bg-white/7"
            >
              <p className="text-xl font-semibold text-white">{category}</p>
              <p className="mt-2 text-sm leading-6 text-slate-400">
                Structured landing pages, eligibility information, documents, and CTAs.
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-y border-white/10 bg-slate-900/80">
        <div className="mx-auto w-full max-w-7xl px-6 py-20 lg:px-8">
          <SectionTitle
            eyebrow="Destination Focus"
            title="Popular countries displayed in a conversion-first layout."
            description="Each destination can later map to a dedicated SEO page with requirements, embassy details, related visa types, and WhatsApp CTA variants."
          />
          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {destinations.map((destination) => (
              <article
                key={destination.name}
                className="rounded-3xl border border-white/10 bg-slate-950/70 p-6 shadow-lg shadow-black/20"
              >
                <p className="text-2xl font-semibold text-white">{destination.name}</p>
                <p className="mt-3 text-sm leading-6 text-slate-400">
                  {destination.summary}
                </p>
                <Link
                  href="/countries"
                  className="mt-6 inline-flex text-sm font-semibold text-cyan-300 transition hover:text-cyan-200"
                >
                  Explore country page
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-6 py-20 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <SectionTitle
              eyebrow="Why Choose Us"
              title="Built around the exact conversion blocks a visa business needs."
              description="This first milestone focuses on the high-value pieces that turn the current starter project into a scalable consultancy platform."
            />
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {reasons.map((reason) => (
                <div
                  key={reason}
                  className="rounded-3xl border border-white/10 bg-white/5 p-5 text-slate-200"
                >
                  {reason}
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[2rem] border border-white/10 bg-gradient-to-br from-cyan-400/15 to-transparent p-8">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">
              Build Status
            </p>
            <ol className="mt-6 space-y-5 text-sm text-slate-200">
              {serviceSteps.map((step, index) => (
                <li key={step.title} className="rounded-3xl border border-white/10 bg-black/20 p-5">
                  <p className="text-xs uppercase tracking-[0.2em] text-cyan-200">
                    Step {index + 1}
                  </p>
                  <p className="mt-2 text-lg font-semibold text-white">{step.title}</p>
                  <p className="mt-2 leading-6 text-slate-300">{step.description}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="border-y border-white/10 bg-slate-900/70">
        <div className="mx-auto w-full max-w-7xl px-6 py-20 lg:px-8">
          <SectionTitle
            eyebrow="Social Proof"
            title="Trust blocks are already shaped for reviews and success stories."
            description="The UI is prepared for client stories, Google review aggregates, and category-based testimonial filtering."
          />
          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {testimonials.map((testimonial) => (
              <blockquote
                key={testimonial.name}
                className="rounded-3xl border border-white/10 bg-slate-950/80 p-6"
              >
                <p className="text-base leading-7 text-slate-200">
                  &ldquo;{testimonial.quote}&rdquo;
                </p>
                <footer className="mt-5">
                  <p className="font-semibold text-white">{testimonial.name}</p>
                  <p className="text-sm text-cyan-300">{testimonial.role}</p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-6 py-20 lg:px-8">
        <SectionTitle
          eyebrow="FAQ Layer"
          title="SEO-ready FAQs can evolve into schema-driven content later."
          description="These blocks are intentionally kept reusable so they can feed a future FAQPage JSON-LD implementation and AI assistant knowledge layer."
        />
        <div className="mt-10 space-y-4">
          {faqs.map((faq) => (
            <div
              key={faq.question}
              className="rounded-3xl border border-white/10 bg-white/5 p-6"
            >
              <p className="text-lg font-semibold text-white">{faq.question}</p>
              <p className="mt-3 max-w-4xl text-sm leading-7 text-slate-300">
                {faq.answer}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
