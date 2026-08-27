"use client";

import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Briefcase,
  CheckCircle2,
  ChevronDown,
  Clock3,
  MapPin,
  MessageCircle,
  Sparkles,
} from "lucide-react";
import { useMemo, useState } from "react";

import { Reveal } from "@/components/shared/reveal";
import {
  careerCulture,
  jobVacancies,
  type JobVacancy,
} from "@/data/careers";
import { siteConfig } from "@/data/site";

const ease = [0.16, 1, 0.3, 1] as const;

function applyWhatsAppHref(job: JobVacancy) {
  const text = `Hello Venture Visionary, I want to apply for the ${job.title} role (${job.id}).`;
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(text)}`;
}

function applyEmailHref(job: JobVacancy) {
  const subject = `Application — ${job.title}`;
  const body = `Hello Venture Visionary team,%0D%0A%0D%0AI would like to apply for the ${job.title} position.%0D%0A%0D%0AName:%0D%0APhone / WhatsApp:%0D%0ACV attached / link:%0D%0A%0D%0AThank you.`;
  return `mailto:${siteConfig.contactEmail}?subject=${encodeURIComponent(subject)}&body=${body}`;
}

function JobCard({ job, index }: { job: JobVacancy; index: number }) {
  const [open, setOpen] = useState(index === 0);
  const shouldReduceMotion = useReducedMotion();

  return (
    <Reveal delay={index * 0.06} className="overflow-hidden rounded-[1.75rem] border border-[#073646]/10 bg-white shadow-[0_18px_50px_rgba(7,54,70,0.06)]">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-start gap-4 p-5 text-left sm:items-center sm:p-6"
        aria-expanded={open}
      >
        <span className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#073646] text-[#f5dfa1] sm:mt-0">
          <Briefcase className="h-5 w-5" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="flex flex-wrap items-center gap-2">
            <span className="font-heading text-xl font-semibold text-[#073646] sm:text-2xl">
              {job.title}
            </span>
            <span className="rounded-full bg-[#edf4f6] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#087d8c]">
              {job.postedLabel}
            </span>
          </span>
          <span className="mt-2 flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-slate-500 sm:text-sm">
            <span className="inline-flex items-center gap-1.5">
              <Sparkles className="h-3.5 w-3.5 text-[#d4af37]" />
              {job.department}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-[#d4af37]" />
              {job.location}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock3 className="h-3.5 w-3.5 text-[#d4af37]" />
              {job.type} · {job.experience}
            </span>
          </span>
          <span className="mt-3 block text-sm leading-6 text-slate-600 sm:leading-7">
            {job.summary}
          </span>
        </span>
        <motion.span
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.25 }}
          className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#073646]/10 bg-[#f7fbfc] text-[#073646]"
        >
          <ChevronDown className="h-4 w-4" />
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {open ? (
          <motion.div
            key="body"
            initial={shouldReduceMotion ? false : { height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={shouldReduceMotion ? undefined : { height: 0, opacity: 0 }}
            transition={{ duration: 0.32, ease }}
            className="overflow-hidden"
          >
            <div className="border-t border-[#073646]/8 px-5 pb-6 pt-2 sm:px-6">
              <div className="grid gap-6 md:grid-cols-2">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#087d8c]">
                    Responsibilities
                  </p>
                  <ul className="mt-3 space-y-2.5">
                    {job.responsibilities.map((item) => (
                      <li key={item} className="flex gap-2.5 text-sm leading-6 text-slate-700">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#087d8c]" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#087d8c]">
                    Requirements
                  </p>
                  <ul className="mt-3 space-y-2.5">
                    {job.requirements.map((item) => (
                      <li key={item} className="flex gap-2.5 text-sm leading-6 text-slate-700">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#d4af37]" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <a
                  href={applyWhatsAppHref(job)}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#073646] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#087d8c]"
                >
                  <MessageCircle className="h-4 w-4" />
                  Apply on WhatsApp
                </a>
                <a
                  href={applyEmailHref(job)}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#073646]/15 px-5 py-3 text-sm font-semibold text-[#073646] transition hover:border-[#d4af37]"
                >
                  Email CV
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </Reveal>
  );
}

export function CareerPageContent() {
  const [filter, setFilter] = useState<"All" | string>("All");
  const departments = useMemo(
    () => ["All", ...Array.from(new Set(jobVacancies.map((j) => j.department)))],
    []
  );
  const filtered =
    filter === "All"
      ? jobVacancies
      : jobVacancies.filter((j) => j.department === filter);

  return (
    <div className="space-y-14 sm:space-y-16">
      <section className="grid gap-4 sm:grid-cols-3">
        {careerCulture.map((item, index) => (
          <Reveal
            key={item.title}
            delay={index * 0.07}
            className="rounded-[1.5rem] border border-[#073646]/10 bg-[linear-gradient(165deg,#ffffff,#f7fbfc)] p-6"
          >
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#087d8c]">
              Why join us
            </p>
            <h2 className="font-heading mt-2 text-2xl font-semibold text-[#073646]">
              {item.title}
            </h2>
            <p className="mt-3 text-sm leading-7 text-slate-600">{item.text}</p>
          </Reveal>
        ))}
      </section>

      <section>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#087d8c]">
              Open roles
            </p>
            <h2 className="font-heading mt-2 text-3xl font-semibold text-[#073646] sm:text-4xl">
              Current job vacancies
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-7 text-slate-600">
              {filtered.length} opening{filtered.length === 1 ? "" : "s"} — apply via WhatsApp
              or email with your CV.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {departments.map((dept) => (
              <button
                key={dept}
                type="button"
                onClick={() => setFilter(dept)}
                className={`rounded-full px-3.5 py-2 text-xs font-semibold transition ${
                  filter === dept
                    ? "bg-[#073646] text-white"
                    : "border border-[#073646]/12 bg-white text-[#073646] hover:border-[#087d8c]/40"
                }`}
              >
                {dept}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 space-y-4">
          {filtered.map((job, index) => (
            <JobCard key={job.id} job={job} index={index} />
          ))}
        </div>
      </section>

      <Reveal className="overflow-hidden rounded-[2rem] border border-[#073646]/10 bg-[linear-gradient(135deg,#041f29,#073646)] p-7 text-white sm:p-10">
        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#f5dfa1]">
              Spontaneous application
            </p>
            <h2 className="font-heading mt-3 text-3xl sm:text-4xl">
              Don’t see the right role?
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-7 text-slate-300 sm:text-base">
              Send your CV anyway. We keep strong profiles for upcoming openings in advisory,
              operations, and growth.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col lg:items-stretch">
            <a
              href={`https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
                "Hello Venture Visionary, I would like to submit a spontaneous career application."
              )}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#d4af37] px-5 py-3.5 text-sm font-semibold text-[#073646] transition hover:bg-white"
            >
              <MessageCircle className="h-4 w-4" />
              Message HR on WhatsApp
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 px-5 py-3.5 text-sm font-semibold text-white transition hover:border-[#d4af37] hover:text-[#f5dfa1]"
            >
              Contact office
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </Reveal>
    </div>
  );
}
