"use client";

import Link from "next/link";
import { useState } from "react";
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
import { SuccessStoriesGallery } from "@/components/sections/success-stories-gallery";
import { BusinessLeadDialog } from "@/components/shared/business-lead-dialog";
import { SafeImage } from "@/components/shared/safe-image";
import type { BusinessService } from "@/data/business-services";
import type { SuccessStory } from "@/data/success-stories";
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
  successStories?: SuccessStory[];
};

function deriveProcessSteps(service: BusinessService) {
  if (service.processSteps?.length) {
    return service.processSteps.map((step, index) => ({
      step: String(index + 1).padStart(2, "0"),
      title: step.title,
      detail: step.detail,
    }));
  }

  const processSection = service.sections.find(
    (section) =>
      section.items?.length && /process|roadmap|method|steps/i.test(section.title)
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
  successStories = [],
}: BusinessServiceViewProps) {
  const shouldReduceMotion = useReducedMotion();
  const [businessFormOpen, setBusinessFormOpen] = useState(false);
  const whatsappLink = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
    `Hello, I would like consultation for ${service.title}.`
  )}`;
  const callLink = `tel:${siteConfig.phoneNumber.replace(/\s+/g, "")}`;
  const processSteps = deriveProcessSteps(service);
  const offeringSections = service.sections.filter(
    (section) =>
      section.groups?.length ||
      (section.items?.length &&
        !/process|roadmap|method|steps/i.test(section.title))
  );

  const mobilePrimaryCta =
    service.primaryCta.length > 28 ? "Get started" : service.primaryCta;

  return (
    <div className="min-w-0 overflow-x-clip">
      {/* Hero */}
      <section className="relative isolate -mt-[var(--site-header-height)] overflow-x-clip overflow-y-hidden bg-[#041f29] pt-[var(--site-header-height)] text-white">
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
          <div className="absolute inset-0 bg-[linear-gradient(160deg,rgba(3,22,29,0.94)_0%,rgba(7,54,70,0.88)_55%,rgba(4,31,41,0.72)_100%)] sm:bg-[linear-gradient(115deg,rgba(3,22,29,0.92)_0%,rgba(7,54,70,0.78)_48%,rgba(4,31,41,0.55)_100%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(212,175,55,0.18),transparent_34%)]" />
        </motion.div>

        <div className="relative mx-auto flex w-full max-w-7xl flex-col justify-end px-4 pb-8 pt-8 sm:min-h-[min(72vh,640px)] sm:px-6 sm:pb-16 sm:pt-28 lg:min-h-[78vh] lg:px-8 lg:pb-20">
          <Stagger eager className="w-full max-w-3xl min-w-0 space-y-3 sm:space-y-5">
            <StaggerItem>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#f5dfa1] transition hover:text-white"
              >
                ← All services
              </Link>
            </StaggerItem>
            <StaggerItem>
              <p className="inline-flex max-w-full rounded-full border border-[#d4af37]/45 bg-[#d4af37]/12 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#f5dfa1] sm:px-4 sm:text-[11px] sm:tracking-[0.22em]">
                <span className="truncate">{service.categoryLabel}</span>
              </p>
            </StaggerItem>
            <StaggerItem className="min-w-0">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#d4af37] sm:text-sm sm:tracking-[0.24em]">
                {service.eyebrow}
              </p>
              <h1 className="mt-2 max-w-full break-words font-heading text-[1.65rem] leading-[1.15] text-balance sm:mt-3 sm:text-5xl lg:text-6xl">
                {service.title}
              </h1>
            </StaggerItem>
            <StaggerItem>
              <p className="max-w-2xl text-[0.92rem] leading-6 text-slate-100 sm:text-lg sm:leading-8">
                {service.subheadline}
              </p>
            </StaggerItem>
            <StaggerItem className="flex w-full min-w-0 flex-col gap-2.5 pt-1 sm:flex-row sm:gap-3 sm:pt-2">
              <HoverLift lift={4} className="w-full sm:w-auto">
                <button
                  type="button"
                  onClick={() => setBusinessFormOpen(true)}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#d4af37] px-5 py-3.5 text-center text-sm font-semibold text-[#073646] transition hover:bg-white sm:w-auto sm:px-6"
                >
                  <span className="sm:hidden">{mobilePrimaryCta}</span>
                  <span className="hidden sm:inline">{service.primaryCta}</span>
                  <ArrowRight className="h-4 w-4 shrink-0" />
                </button>
              </HoverLift>
              <HoverLift lift={4} className="w-full sm:w-auto">
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/25 bg-white/5 px-5 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition hover:border-[#d4af37] hover:text-[#f5dfa1] sm:w-auto sm:px-6"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" />
                  WhatsApp
                </a>
              </HoverLift>
            </StaggerItem>
          </Stagger>
        </div>
      </section>

      {/* Overview */}
      <section className="bg-[linear-gradient(180deg,#f7fbfc_0%,#eef5f7_100%)]">
        <div className="mx-auto grid max-w-7xl gap-5 px-4 py-8 sm:gap-8 sm:px-6 sm:py-16 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10 lg:px-8 lg:py-20">
          <Reveal variant="up" className="min-w-0">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#087d8c] sm:text-sm sm:tracking-[0.24em]">
              {service.overviewTitle}
            </p>
            <h2 className="mt-2.5 break-words font-heading text-[1.45rem] leading-tight text-[#073646] sm:mt-4 sm:text-4xl">
              {service.headline}
            </h2>
            <p className="mt-3 text-[0.94rem] leading-7 text-slate-600 sm:mt-5 sm:text-lg sm:leading-8">
              {service.overview}
            </p>
            <div className="mt-5 flex w-full flex-col gap-2.5 sm:mt-8 sm:flex-row sm:flex-wrap sm:gap-3">
              <a
                href={callLink}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#073646]/15 bg-white px-5 py-3 text-sm font-semibold text-[#073646] transition hover:border-[#d4af37] sm:w-auto"
              >
                <Phone className="h-4 w-4 shrink-0 text-[#087d8c]" />
                {siteConfig.phoneNumber}
              </a>
              <button
                type="button"
                onClick={() => setBusinessFormOpen(true)}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#073646] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#d4af37] hover:text-[#073646] sm:w-auto"
              >
                Free business consultation
                <ArrowRight className="h-4 w-4 shrink-0" />
              </button>
            </div>
          </Reveal>

          <Reveal delay={0.1} variant="scale" className="min-w-0">
            <div className="overflow-hidden rounded-[1.35rem] border border-[#073646]/10 bg-[#041f29] p-5 text-white shadow-[0_24px_70px_rgba(7,54,70,0.18)] sm:rounded-[1.75rem] sm:p-7">
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#f5dfa1] sm:text-[11px] sm:tracking-[0.22em]">
                Service snapshot
              </p>
              <h3 className="mt-3 break-words font-heading text-xl sm:text-2xl">
                {service.title}
              </h3>
              <p className="mt-3 text-sm leading-7 text-slate-300">{service.shortDesc}</p>
              <div className="mt-5 space-y-2.5 sm:mt-6 sm:space-y-3">
                {service.benefits.slice(0, 4).map((benefit, index) => (
                  <motion.div
                    key={benefit}
                    initial={shouldReduceMotion ? false : { opacity: 0, x: 16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{
                      delay: 0.08 + index * 0.06,
                      duration: 0.45,
                      ease: easeSoft,
                    }}
                    className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 px-3.5 py-3 sm:px-4"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#d4af37]" />
                    <span className="min-w-0 text-sm leading-6 text-slate-100">
                      {benefit}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Benefits */}
      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <Reveal className="max-w-3xl min-w-0">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#087d8c] sm:text-sm sm:tracking-[0.24em]">
            {service.benefitsTitle}
          </p>
          <h2 className="mt-2.5 font-heading text-[1.45rem] text-[#073646] sm:mt-4 sm:text-4xl">
            Why clients choose this service
          </h2>
          <p className="mt-2.5 text-[0.94rem] leading-7 text-slate-600 sm:mt-4 sm:text-base sm:leading-8">
            Clear outcomes, premium handling, and Qatar-ready execution — organised for
            speed and confidence.
          </p>
        </Reveal>

        <div className="mt-6 grid grid-cols-1 gap-2.5 sm:mt-10 sm:grid-cols-2 sm:gap-4 xl:grid-cols-4">
          {service.benefits.map((benefit, index) => (
            <Reveal key={benefit} delay={index * 0.04} variant="up">
              <HoverLift lift={6} className="h-full">
                <div className="group relative h-full overflow-hidden rounded-[1.15rem] border border-[#073646]/10 bg-white p-4 shadow-[0_16px_40px_rgba(7,54,70,0.06)] transition hover:border-[#d4af37]/45 sm:rounded-[1.5rem] sm:p-6">
                  <span className="absolute -right-3 -top-3 hidden text-6xl font-heading text-[#073646]/[0.04] transition group-hover:text-[#d4af37]/20 sm:block">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div className="flex items-start gap-3 sm:block">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#073646] text-[#f5dfa1] sm:h-11 sm:w-11 sm:rounded-2xl">
                      <CheckCircle2 className="h-4 w-4 sm:h-5 sm:w-5" />
                    </span>
                    <p className="relative min-w-0 pt-0.5 text-sm font-semibold leading-6 text-[#073646] sm:mt-5 sm:pt-0 sm:text-base sm:leading-7">
                      {benefit}
                    </p>
                  </div>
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
          <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
            <Reveal className="max-w-3xl min-w-0">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#087d8c] sm:text-sm sm:tracking-[0.24em]">
                What we cover
              </p>
              <h2 className="mt-2.5 break-words font-heading text-[1.45rem] text-[#073646] sm:mt-4 sm:text-4xl">
                {section.title}
              </h2>
              {section.intro ? (
                <p className="mt-2.5 text-[0.94rem] leading-7 text-slate-600 sm:mt-4 sm:text-base sm:leading-8">
                  {section.intro}
                </p>
              ) : null}
            </Reveal>

            {section.groups?.length ? (
              <div className="mt-6 grid gap-3 sm:mt-10 sm:gap-5 md:grid-cols-2 xl:grid-cols-3">
                {section.groups.map((group, index) => (
                  <Reveal key={group.title} delay={index * 0.05} variant="up">
                    <HoverLift lift={7} className="h-full">
                      <article className="flex h-full flex-col rounded-[1.15rem] border border-[#073646]/10 bg-white p-4 shadow-[0_18px_45px_rgba(7,54,70,0.07)] sm:rounded-[1.75rem] sm:p-7">
                        <div className="flex items-center justify-between gap-3">
                          <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,#073646,#087d8c)] text-[#f5dfa1] sm:h-12 sm:w-12">
                            <FileCheck2 className="h-4 w-4 sm:h-5 sm:w-5" />
                          </span>
                          <span className="rounded-full border border-[#d4af37]/35 bg-[#fff8e8] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#073646] sm:px-3 sm:text-[11px] sm:tracking-[0.16em]">
                            Included
                          </span>
                        </div>
                        <h3 className="mt-3.5 break-words font-heading text-lg text-[#073646] sm:mt-5 sm:text-2xl">
                          {group.title}
                        </h3>
                        <ul className="mt-3.5 flex-1 space-y-2.5 sm:mt-4 sm:space-y-3">
                          {group.items.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-3 text-sm leading-6 text-slate-600"
                            >
                              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#d4af37]" />
                              <span className="min-w-0">{item}</span>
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
              <div className="mt-6 grid gap-2.5 sm:mt-10 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
                {section.items.map((item, index) => (
                  <Reveal key={item} delay={index * 0.04} variant="up">
                    <div className="rounded-[1.15rem] border border-[#073646]/10 bg-[#073646] px-4 py-3.5 text-white shadow-[0_16px_40px_rgba(7,54,70,0.16)] sm:rounded-[1.5rem] sm:px-5 sm:py-5">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#f5dfa1] sm:text-xs sm:tracking-[0.2em]">
                        Capability {String(index + 1).padStart(2, "0")}
                      </p>
                      <p className="mt-1.5 text-[0.95rem] font-semibold leading-6 sm:mt-3 sm:text-lg sm:leading-7">
                        {item}
                      </p>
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
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
          <Reveal className="max-w-3xl min-w-0">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#d4af37] sm:text-sm sm:tracking-[0.24em]">
              How it works
            </p>
            <h2 className="mt-2.5 font-heading text-[1.45rem] sm:mt-4 sm:text-4xl">
              A clear process from first call to final delivery
            </h2>
            <p className="mt-2.5 text-[0.94rem] leading-7 text-slate-300 sm:mt-4 sm:text-base sm:leading-8">
              We simplify complex procedures into a guided, fully managed journey — with
              premium communication at every stage.
            </p>
          </Reveal>

          <div className="relative mt-6 space-y-2.5 sm:mt-12 sm:space-y-4">
            <div className="pointer-events-none absolute bottom-4 left-[1.65rem] top-4 hidden w-px bg-[linear-gradient(180deg,#d4af37,transparent)] sm:block" />
            {processSteps.map((step, index) => (
              <Reveal key={step.step} delay={index * 0.05} variant="up">
                <div className="group grid grid-cols-[auto_1fr] items-start gap-3 rounded-[1.15rem] border border-white/10 bg-white/[0.04] p-3.5 transition hover:border-[#d4af37]/4 hover:bg-white/[0.07] sm:items-center sm:gap-6 sm:rounded-[1.5rem] sm:p-6">
                  <div className="relative z-10 flex h-10 w-10 items-center justify-center rounded-full border border-[#d4af37]/5 bg-[#073646] font-heading text-sm text-[#f5dfa1] shadow-[0_0_0_6px_rgba(4,31,41,1)] transition group-hover:bg-[#d4af37] group-hover:text-[#073646] sm:h-14 sm:w-14 sm:text-lg">
                    {step.step}
                  </div>
                  <div className="min-w-0">
                    <h3 className="break-words font-heading text-base leading-snug sm:text-2xl">
                      {step.title}
                    </h3>
                    <p className="mt-1 text-sm leading-6 text-slate-300 sm:mt-2 sm:leading-7 sm:text-base">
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
      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <Reveal className="max-w-3xl min-w-0">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#087d8c] sm:text-sm sm:tracking-[0.24em]">
            {service.whyUsTitle}
          </p>
          <h2 className="mt-2.5 font-heading text-[1.45rem] text-[#073646] sm:mt-4 sm:text-4xl">
            Local intelligence. Premium execution.
          </h2>
        </Reveal>

        <div className="mt-6 grid gap-2.5 sm:mt-10 sm:gap-4 md:grid-cols-2 xl:grid-cols-3">
          {service.whyUs.map((item, index) => {
            const Icon = whyIcons[index % whyIcons.length];
            return (
              <Reveal key={item} delay={index * 0.05} variant="up">
                <HoverLift lift={6} className="h-full">
                  <div className="flex h-full gap-3 rounded-[1.15rem] border border-[#d4af37]/30 bg-[linear-gradient(160deg,#fffdf6,#fff8e8)] p-3.5 sm:gap-4 sm:rounded-[1.5rem] sm:p-6">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#073646] text-[#f5dfa1] sm:h-12 sm:w-12">
                      <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
                    </span>
                    <p className="min-w-0 pt-1.5 text-sm font-semibold leading-6 text-[#073646] sm:pt-2 sm:text-base sm:leading-7">
                      {item}
                    </p>
                  </div>
                </HoverLift>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Mid CTA */}
      <section className="px-4 sm:px-6 lg:px-8">
        <Reveal variant="up">
          <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[1.25rem] border border-[#d4af37]/35 bg-[linear-gradient(125deg,#041f29_0%,#073646_55%,#087d8c_100%)] px-4 py-7 text-white sm:rounded-[2rem] sm:px-10 sm:py-12">
            <div className="pointer-events-none absolute -right-10 top-0 h-48 w-48 rounded-full bg-[#d4af37]/20 blur-3xl" />
            <div className="relative grid gap-4 lg:grid-cols-[1.2fr_auto] lg:items-center lg:gap-6">
              <div className="min-w-0">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#f5dfa1] sm:text-sm sm:tracking-[0.24em]">
                  Ready to begin?
                </p>
                <h2 className="mt-2 break-words font-heading text-[1.4rem] sm:mt-3 sm:text-4xl">
                  {service.ctaTitle}
                </h2>
                <p className="mt-2.5 text-[0.94rem] leading-7 text-slate-200 sm:mt-4 sm:text-base sm:leading-8">
                  {service.ctaBody}
                </p>
                {service.ctaNote ? (
                  <p className="mt-3 text-sm font-medium text-[#f5dfa1]">{service.ctaNote}</p>
                ) : null}
              </div>
              <div className="flex w-full flex-col gap-2.5 sm:flex-row lg:w-auto lg:flex-col">
                <button
                  type="button"
                  onClick={() => setBusinessFormOpen(true)}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#d4af37] px-5 py-3.5 text-center text-sm font-semibold text-[#073646] hover:bg-white sm:w-auto sm:px-6"
                >
                  <span className="sm:hidden">{mobilePrimaryCta}</span>
                  <span className="hidden sm:inline">{service.primaryCta}</span>
                  <ArrowRight className="h-4 w-4 shrink-0" />
                </button>
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/25 px-5 py-3.5 text-sm font-semibold text-white hover:border-[#d4af37] hover:text-[#f5dfa1] sm:w-auto sm:px-6"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" />
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Related */}
      {relatedServices.length ? (
        <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
          <Reveal className="max-w-3xl min-w-0">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#087d8c] sm:text-sm sm:tracking-[0.24em]">
              You may also need
            </p>
            <h2 className="mt-2.5 font-heading text-[1.45rem] text-[#073646] sm:mt-4 sm:text-4xl">
              Related premium services
            </h2>
          </Reveal>

          <div className="mt-6 grid gap-3 sm:mt-10 sm:gap-5 md:grid-cols-2 xl:grid-cols-3">
            {relatedServices.map((item, index) => (
              <Reveal key={item.slug} delay={index * 0.06} variant="up">
                <HoverLift lift={7} className="h-full">
                  <Link
                    href={`/services/${item.slug}`}
                    className="group flex h-full flex-col overflow-hidden rounded-[1.15rem] border border-[#073646]/10 bg-white shadow-[0_16px_40px_rgba(7,54,70,0.07)] transition hover:border-[#d4af37]/45 sm:rounded-[1.75rem]"
                  >
                    <div className="relative h-36 overflow-hidden sm:h-44">
                      <SafeImage
                        src={item.image}
                        alt={item.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover transition duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#041f29]/55 to-transparent" />
                    </div>
                    <div className="flex flex-1 flex-col p-4 sm:p-6">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#087d8c] sm:text-[11px] sm:tracking-[0.18em]">
                        {item.categoryLabel}
                      </p>
                      <h3 className="mt-1.5 break-words font-heading text-base text-[#073646] sm:mt-2 sm:text-xl">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 flex-1 text-sm leading-6 text-slate-600 sm:mt-3 sm:leading-7">
                        {item.shortDesc}
                      </p>
                      <span className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-[#087d8c] group-hover:text-[#073646] sm:mt-5">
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

      {successStories.length ? (
        <SuccessStoriesGallery
          stories={successStories}
          eyebrow="Success Stories"
          title="Clients who moved forward with this kind of support."
          description={`Real business consultancy journeys from clients who used our ${service.title} support.`}
          ctaLabel="Start your story"
        />
      ) : null}

      {/* Final CTA */}
      <section className="border-t border-[#073646]/10 bg-[#e8f1f4]/80">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 px-4 py-8 sm:gap-6 sm:px-6 sm:py-14 lg:flex-row lg:items-center lg:px-8">
          <div className="min-w-0">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#087d8c] sm:text-sm sm:tracking-[0.24em]">
              Venture Visionary
            </p>
            <h2 className="mt-2 break-words font-heading text-[1.25rem] leading-snug text-[#073646] sm:mt-3 sm:text-3xl">
              Talk to a consultant about {service.title}
            </h2>
          </div>
          <div className="flex w-full flex-col gap-2.5 sm:w-auto sm:flex-row sm:flex-wrap sm:gap-3">
            <button
              type="button"
              onClick={() => setBusinessFormOpen(true)}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#073646] px-5 py-3.5 text-sm font-semibold text-white hover:bg-[#d4af37] hover:text-[#073646] sm:w-auto sm:px-6"
            >
              Get Free Consultation
              <ArrowRight className="h-4 w-4 shrink-0" />
            </button>
            <a
              href={whatsappLink}
              target="_blank"
              rel="noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#073646]/2 bg-white px-5 py-3.5 text-sm font-semibold text-[#073646] hover:border-[#d4af37] sm:w-auto sm:px-6"
            >
              <MessageCircle className="h-4 w-4 shrink-0 text-[#087d8c]" />
              WhatsApp Now
            </a>
          </div>
        </div>
      </section>

      <BusinessLeadDialog
        open={businessFormOpen}
        onClose={() => setBusinessFormOpen(false)}
        serviceSlug={service.slug}
        serviceTitle={service.title}
      />
    </div>
  );
}
