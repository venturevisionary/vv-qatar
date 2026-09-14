"use client";

import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  CheckCircle2,
  ClipboardList,
  FileCheck2,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
  TimerReset,
} from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

import { HoverLift, Reveal, Stagger, StaggerItem } from "@/components/shared/reveal";
import { SafeImage } from "@/components/shared/safe-image";
import type { BusinessService } from "@/data/business-services";
import { siteConfig } from "@/data/site";
import { easeSoft } from "@/lib/motion";

type RelatedService = {
  slug: string;
  title: string;
  shortDesc: string;
  image: string;
  categoryLabel: string;
};

type BusinessServiceViewProps = {
  service: BusinessService;
  relatedServices?: RelatedService[];
};

function deriveProcessSteps(service: BusinessService) {
  const processSection = service.sections.find(
    (section) => section.items?.length && /process|roadmap|method|steps/i.test(section.title)
  );

  if (processSection?.items?.length) {
    return processSection.items.map((title, index) => ({
      step: String(index + 1).padStart(2, "0"),
      title,
      detail:
        index === 0
          ? "We review your goal and confirm the exact pathway."
          : index === processSection.items!.length - 1
            ? "We close the loop with delivery and next-step guidance."
            : "Our consultants execute this stage with clear updates.",
    }));
  }

  const firstGroups = service.sections.find((section) => section.groups?.length)?.groups;
  if (firstGroups?.length) {
    return firstGroups.map((group, index) => ({
      step: String(index + 1).padStart(2, "0"),
      title: group.title,
      detail: group.items.slice(0, 2).join(" · "),
    }));
  }

  return [
    {
      step: "01",
      title: "Consultation & assessment",
      detail: "Share your goal. We map requirements, timeline, and documents.",
    },
    {
      step: "02",
      title: "Document preparation",
      detail: "We prepare checklists and guide every supporting file.",
    },
    {
      step: "03",
      title: "Authority submission",
      detail: "Our team coordinates filings with the relevant Qatar authorities.",
    },
    {
      step: "04",
      title: "Tracking & updates",
      detail: "You receive clear progress updates until approval.",
    },
    {
      step: "05",
      title: "Handover & next steps",
      detail: "We deliver outcomes and advise on what comes after.",
    },
  ];
}

const whyIcons = [ShieldCheck, TimerReset, BadgeCheck, Sparkles, FileCheck2, ClipboardList];

export function BusinessServiceView({
  service,
  relatedServices = [],
}: BusinessServiceViewProps) {
  const shouldReduceMotion = useReducedMotion();
  const whatsappLink = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
    `Hello, I would like consultation for ${service.title}.`
  )}`;
  const callLink = `tel:${siteConfig.phoneNumber.replace(/\s+/g, "")}`;
  const processSteps = deriveProcessSteps(service);
  const offeringSections = service.sections.filter(
    (section) => section.groups?.length || (section.items?.length && !/process|roadmap|method|steps/i.test(section.title))
  );

  return (
    <div className="overflow-hidden">
      {/* Hero */}
      <section className="relative isolate min-h-[78vh] overflow-hidden bg-[#041f29] text-white">
        <motion.div
          className="absolute inset-0"
          initial={shouldReduceMotion ? false : { scale: 1.08, opacity: 0.7 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.2, ease: easeSoft }}
        >
          <SafeImage
            src={service.image}
            alt={service.title}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-[linear-gradient(115deg,rgba(3,22,29,0.92)_0%,rgba(7,54,70,0.78)_48%,rgba(4,31,41,0.55)_100%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(212,175,55,0.18),transparent_34%)]" />
        </motion.div>

        <div className="relative mx-auto flex min-h-[78vh] w-full max-w-7xl flex-col justify-end px-4 pb-14 pt-28 sm:px-6 sm:pb-16 lg:px-8 lg:pb-20">
          <Stagger eager className="max-w-3xl space-y-5">
            <StaggerItem>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#f5dfa1] transition hover:text-white"
              >
                ← All services
              </Link>
            </StaggerItem>
            <StaggerItem>
              <p className="inline-flex rounded-full border border-[#d4af37]/45 bg-[#d4af37]/12 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#f5dfa1]">
                {service.categoryLabel}
              </p>
            </StaggerItem>
            <StaggerItem>
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[#d4af37]">
                {service.eyebrow}
              </p>
              <h1 className="mt-3 font-heading text-4xl leading-tight sm:text-5xl lg:text-6xl">
                {service.title}
              </h1>
            </StaggerItem>
            <StaggerItem>
              <p className="max-w-2xl text-base leading-8 text-slate-100 sm:text-lg">
                {service.subheadline}
              </p>
            </StaggerItem>
            <StaggerItem className="flex flex-col gap-3 pt-2 sm:flex-row">
              <HoverLift lift={4}>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#d4af37] px-6 py-3.5 text-sm font-semibold text-[#073646] transition hover:bg-white"
                >
                  {service.primaryCta}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </HoverLift>
              <HoverLift lift={4}>
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition hover:border-[#d4af37] hover:text-[#f5dfa1]"
                >
                  <MessageCircle className="h-4 w-4" />
                  {service.secondaryCta}
                </a>
              </HoverLift>
            </StaggerItem>
          </Stagger>
        </div>
      </section>

      {/* Overview + quick benefits strip */}
      <section className="bg-[linear-gradient(180deg,#f7fbfc_0%,#eef5f7_100%)]">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-14 sm:px-6 sm:py-16 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10 lg:px-8 lg:py-20">
          <Reveal variant="blur">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[#087d8c]">
              {service.overviewTitle}
            </p>
            <h2 className="mt-4 font-heading text-3xl text-[#073646] sm:text-4xl">
              {service.headline}
            </h2>
            <p className="mt-5 text-base leading-8 text-slate-600 sm:text-lg">
              {service.overview}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={callLink}
                className="inline-flex items-center gap-2 rounded-full border border-[#073646]/15 bg-white px-5 py-3 text-sm font-semibold text-[#073646] transition hover:border-[#d4af37]"
              >
                <Phone className="h-4 w-4 text-[#087d8c]" />
                {siteConfig.phoneNumber}
              </a>
              <Link
                href="/eligibility"
                className="inline-flex items-center gap-2 rounded-full bg-[#073646] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#d4af37] hover:text-[#073646]"
              >
                Free consultation
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.1} variant="scale">
            <div className="overflow-hidden rounded-[1.75rem] border border-[#073646]/10 bg-[#041f29] p-6 text-white shadow-[0_24px_70px_rgba(7,54,70,0.18)] sm:p-7">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#f5dfa1]">
                Service snapshot
              </p>
              <h3 className="mt-3 font-heading text-2xl">{service.title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-300">{service.shortDesc}</p>
              <div className="mt-6 space-y-3">
                {service.benefits.slice(0, 4).map((benefit, index) => (
                  <motion.div
                    key={benefit}
                    initial={shouldReduceMotion ? false : { opacity: 0, x: 16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ delay: 0.08 + index * 0.06, duration: 0.45, ease: easeSoft }}
                    className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#d4af37]" />
                    <span className="text-sm leading-6 text-slate-100">{benefit}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Benefits grid */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <Reveal className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[#087d8c]">
            {service.benefitsTitle}
          </p>
          <h2 className="mt-4 font-heading text-3xl text-[#073646] sm:text-4xl">
            Why clients choose this service
          </h2>
          <p className="mt-4 leading-8 text-slate-600">
            Clear outcomes, premium handling, and Qatar-ready execution — organised for speed and confidence.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {service.benefits.map((benefit, index) => (
            <Reveal key={benefit} delay={index * 0.05} variant="scale">
              <HoverLift lift={6} className="h-full">
                <div className="group relative h-full overflow-hidden rounded-[1.5rem] border border-[#073646]/10 bg-white p-6 shadow-[0_16px_40px_rgba(7,54,70,0.06)] transition hover:border-[#d4af37]/45">
                  <span className="absolute -right-3 -top-3 text-6xl font-heading text-[#073646]/[0.04] transition group-hover:text-[#d4af37]/20">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#073646] text-[#f5dfa1]">
                    <CheckCircle2 className="h-5 w-5" />
                  </span>
                  <p className="relative mt-5 font-semibold leading-7 text-[#073646]">
                    {benefit}
                  </p>
                </div>
              </HoverLift>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Offerings */}
      {offeringSections.map((section, sectionIndex) => (
        <section
          key={section.title}
          className={
            sectionIndex % 2 === 0
              ? "border-y border-[#073646]/10 bg-[#e8f1f4]/70"
              : "bg-transparent"
          }
        >
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
            <Reveal className="max-w-3xl">
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[#087d8c]">
                What we cover
              </p>
              <h2 className="mt-4 font-heading text-3xl text-[#073646] sm:text-4xl">
                {section.title}
              </h2>
              {section.intro ? (
                <p className="mt-4 leading-8 text-slate-600">{section.intro}</p>
              ) : null}
            </Reveal>

            {section.groups?.length ? (
              <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                {section.groups.map((group, index) => (
                  <Reveal key={group.title} delay={index * 0.06} variant="up">
                    <HoverLift lift={7} className="h-full">
                      <article className="flex h-full flex-col rounded-[1.75rem] border border-[#073646]/10 bg-white p-6 shadow-[0_18px_45px_rgba(7,54,70,0.07)] sm:p-7">
                        <div className="flex items-center justify-between gap-3">
                          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,#073646,#087d8c)] text-[#f5dfa1]">
                            <FileCheck2 className="h-5 w-5" />
                          </span>
                          <span className="rounded-full border border-[#d4af37]/35 bg-[#fff8e8] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#073646]">
                            Included
                          </span>
                        </div>
                        <h3 className="mt-5 font-heading text-xl text-[#073646] sm:text-2xl">
                          {group.title}
                        </h3>
                        <ul className="mt-4 flex-1 space-y-3">
                          {group.items.map((item) => (
                            <li key={item} className="flex items-start gap-3 text-sm leading-6 text-slate-600">
                              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#d4af37]" />
                              {item}
                            </li>
                          ))}
                        </ul>
                      </article>
                    </HoverLift>
                  </Reveal>
                ))}
              </div>
            ) : null}

            {section.items?.length ? (
              <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {section.items.map((item, index) => (
                  <Reveal key={item} delay={index * 0.05} variant="scale">
                    <div className="rounded-[1.5rem] border border-[#073646]/10 bg-[#073646] px-5 py-5 text-white shadow-[0_16px_40px_rgba(7,54,70,0.16)]">
                      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#f5dfa1]">
                        Capability {String(index + 1).padStart(2, "0")}
                      </p>
                      <p className="mt-3 text-lg font-semibold leading-7">{item}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
            ) : null}
          </div>
        </section>
      ))}

      {/* Process */}
      <section className="bg-[#041f29] text-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
          <Reveal className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[#d4af37]">
              How it works
            </p>
            <h2 className="mt-4 font-heading text-3xl sm:text-4xl">
              A clear process from first call to final delivery
            </h2>
            <p className="mt-4 leading-8 text-slate-300">
              We simplify complex procedures into a guided, fully managed journey — with premium communication at every stage.
            </p>
          </Reveal>

          <div className="relative mt-12 space-y-4">
            <div className="pointer-events-none absolute bottom-4 left-[1.65rem] top-4 hidden w-px bg-[linear-gradient(180deg,#d4af37,transparent)] sm:block" />
            {processSteps.map((step, index) => (
              <Reveal key={step.step} delay={index * 0.07} variant="left">
                <div className="group grid gap-4 rounded-[1.5rem] border border-white/10 bg-white/[0.04] p-5 transition hover:border-[#d4af37]/4 hover:bg-white/[0.07] sm:grid-cols-[auto_1fr] sm:items-center sm:gap-6 sm:p-6">
                  <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full border border-[#d4af37]/5 bg-[#073646] font-heading text-lg text-[#f5dfa1] shadow-[0_0_0_6px_rgba(4,31,41,1)] transition group-hover:bg-[#d4af37] group-hover:text-[#073646]">
                    {step.step}
                  </div>
                  <div>
                    <h3 className="font-heading text-xl sm:text-2xl">{step.title}</h3>
                    <p className="mt-2 text-sm leading-7 text-slate-300 sm:text-base">
                      {step.detail}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Why us */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <Reveal className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[#087d8c]">
            {service.whyUsTitle}
          </p>
          <h2 className="mt-4 font-heading text-3xl text-[#073646] sm:text-4xl">
            Local intelligence. Premium execution.
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {service.whyUs.map((item, index) => {
            const Icon = whyIcons[index % whyIcons.length];
            return (
              <Reveal key={item} delay={index * 0.06} variant="scale">
                <HoverLift lift={6} className="h-full">
                  <div className="flex h-full gap-4 rounded-[1.5rem] border border-[#d4af37]/30 bg-[linear-gradient(160deg,#fffdf6,#fff8e8)] p-6">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#073646] text-[#f5dfa1]">
                      <Icon className="h-5 w-5" />
                    </span>
                    <p className="pt-2 font-semibold leading-7 text-[#073646]">{item}</p>
                  </div>
                </HoverLift>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Mid CTA banner */}
      <section className="px-4 sm:px-6 lg:px-8">
        <Reveal variant="scale">
          <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] border border-[#d4af37]/35 bg-[linear-gradient(125deg,#041f29_0%,#073646_55%,#087d8c_100%)] px-6 py-10 text-white sm:px-10 sm:py-12">
            <div className="pointer-events-none absolute -right-10 top-0 h-48 w-48 rounded-full bg-[#d4af37]/20 blur-3xl" />
            <div className="relative grid gap-6 lg:grid-cols-[1.2fr_auto] lg:items-center">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[#f5dfa1]">
                  Ready to begin?
                </p>
                <h2 className="mt-3 max-w-2xl font-heading text-3xl sm:text-4xl">
                  {service.ctaTitle}
                </h2>
                <p className="mt-4 max-w-2xl leading-8 text-slate-200">
                  {service.ctaBody}
                </p>
                {service.ctaNote ? (
                  <p className="mt-3 text-sm font-medium text-[#f5dfa1]">{service.ctaNote}</p>
                ) : null}
              </div>
              <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#d4af37] px-6 py-3.5 text-sm font-semibold text-[#073646] hover:bg-white"
                >
                  {service.primaryCta}
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 px-6 py-3.5 text-sm font-semibold text-white hover:border-[#d4af37] hover:text-[#f5dfa1]"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Related */}
      {relatedServices.length ? (
        <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
          <Reveal className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[#087d8c]">
              You may also need
            </p>
            <h2 className="mt-4 font-heading text-3xl text-[#073646] sm:text-4xl">
              Related premium services
            </h2>
          </Reveal>

          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {relatedServices.map((item, index) => (
              <Reveal key={item.slug} delay={index * 0.07} variant="up">
                <HoverLift lift={7} className="h-full">
                  <Link
                    href={`/services/${item.slug}`}
                    className="group flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-[#073646]/10 bg-white shadow-[0_16px_40px_rgba(7,54,70,0.07)] transition hover:border-[#d4af37]/45"
                  >
                    <div className="relative h-44 overflow-hidden">
                      <SafeImage
                        src={item.image}
                        alt={item.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover transition duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#041f29]/55 to-transparent" />
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#087d8c]">
                        {item.categoryLabel}
                      </p>
                      <h3 className="mt-2 font-heading text-xl text-[#073646]">
                        {item.title}
                      </h3>
                      <p className="mt-3 flex-1 text-sm leading-7 text-slate-600">
                        {item.shortDesc}
                      </p>
                      <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#087d8c] group-hover:text-[#073646]">
                        View service
                        <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                      </span>
                    </div>
                  </Link>
                </HoverLift>
              </Reveal>
            ))}
          </div>
        </section>
      ) : null}

      {/* Final CTA */}
      <section className="border-t border-[#073646]/10 bg-[#e8f1f4]/80">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 py-12 sm:px-6 sm:py-14 lg:flex-row lg:items-center lg:px-8">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[#087d8c]">
              Venture Visionary
            </p>
            <h2 className="mt-3 font-heading text-2xl text-[#073646] sm:text-3xl">
              Talk to a consultant about {service.title}
            </h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-[#073646] px-6 py-3.5 text-sm font-semibold text-white hover:bg-[#d4af37] hover:text-[#073646]"
            >
              Get Free Consultation
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href={whatsappLink}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#073646]/2 bg-white px-6 py-3.5 text-sm font-semibold text-[#073646] hover:border-[#d4af37]"
            >
              <MessageCircle className="h-4 w-4 text-[#087d8c]" />
              WhatsApp Now
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
