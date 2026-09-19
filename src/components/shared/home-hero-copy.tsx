"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { BriefcaseBusiness, Plane } from "lucide-react";

import { HoverLift, Stagger, StaggerItem } from "@/components/shared/reveal";
import { easeSoft } from "@/lib/motion";

type TrustStat = {
  label: string;
  value: string;
};

type HomeHeroCopyProps = {
  eyebrow: string;
  title: string;
  description: string;
  whatsappLink: string;
  trustStats: TrustStat[];
};

export function HomeHeroCopy({
  eyebrow,
  title,
  description,
  whatsappLink,
  trustStats,
}: HomeHeroCopyProps) {
  const shouldReduceMotion = useReducedMotion();
  const mobileStats = trustStats.slice(0, 2);

  return (
    <Stagger
      eager
      className="relative z-10 w-full min-w-0 max-w-3xl space-y-3.5 sm:space-y-7 md:space-y-8"
    >
      <StaggerItem className="min-w-0">
        <p className="inline-flex max-w-full rounded-full border border-[#d4af37]/45 bg-[#d4af37]/10 px-3 py-1.5 text-[10px] font-semibold uppercase leading-snug tracking-[0.12em] text-[#f5dfa1] sm:px-4 sm:py-2 sm:text-[11px] sm:tracking-[0.2em]">
          <span className="block truncate sm:whitespace-normal sm:overflow-visible">
            <span className="sm:hidden">Visa & business consultancy</span>
            <span className="hidden sm:inline">{eyebrow}</span>
          </span>
        </p>
      </StaggerItem>

      <StaggerItem className="min-w-0 space-y-2.5 sm:space-y-4 md:space-y-5">
        <p className="font-display text-[1.55rem] leading-none text-[#f5dfa1] sm:text-3xl md:text-4xl">
          Venture Visionary
        </p>
        <h1 className="font-heading w-full max-w-full text-[1.35rem] font-semibold leading-[1.25] text-balance text-white break-words sm:text-5xl sm:leading-tight lg:text-6xl">
          {title}
        </h1>
        <p className="type-copy w-full max-w-full text-[0.875rem] leading-6 text-slate-100/95 break-words sm:line-clamp-none sm:!text-lg sm:leading-8">
          <span className="line-clamp-3 sm:line-clamp-none">{description}</span>
        </p>
        <div className="flex flex-wrap gap-2 pt-1 sm:gap-3">
          <Link
            href="#visa-consultancy"
            className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/8 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#f5dfa1] transition hover:border-[#d4af37]/55 hover:bg-white/12 sm:px-4 sm:text-xs"
          >
            <Plane className="h-3.5 w-3.5" />
            Visa Consultancy
          </Link>
          <Link
            href="#business-consultancy"
            className="inline-flex items-center gap-2 rounded-full border border-[#d4af37]/45 bg-[#d4af37]/15 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#f5dfa1] transition hover:bg-[#d4af37] hover:text-[#073646] sm:px-4 sm:text-xs"
          >
            <BriefcaseBusiness className="h-3.5 w-3.5" />
            Business Consultancy
          </Link>
        </div>
      </StaggerItem>

      <StaggerItem className="flex min-w-0 w-full flex-col gap-2.5 sm:flex-row sm:gap-4">
        <HoverLift lift={4} className="w-full min-w-0 sm:w-auto">
          <Link
            href="/eligibility"
            className="inline-flex w-full min-w-0 items-center justify-center rounded-full bg-[#087d8c] px-4 py-3 text-center text-sm font-semibold text-white shadow-[0_12px_28px_rgba(8,125,140,0.35)] transition hover:bg-[#d4af37] hover:text-[#073646] sm:w-auto sm:px-6 sm:py-3.5 sm:text-base"
          >
            <span className="sm:hidden">Free consult</span>
            <span className="hidden sm:inline">Free Consultation</span>
          </Link>
        </HoverLift>
        <HoverLift lift={4} className="w-full min-w-0 sm:w-auto">
          <Link
            href="/services#business-setup"
            className="inline-flex w-full min-w-0 items-center justify-center rounded-full border border-[#d4af37]/55 bg-[#d4af37]/12 px-4 py-2.5 text-center text-sm font-semibold text-[#f5dfa1] transition hover:bg-[#d4af37] hover:text-[#073646] sm:w-auto sm:px-6 sm:py-3.5 sm:text-base"
          >
            <span className="sm:hidden">Business setup</span>
            <span className="hidden sm:inline">Explore Business Setup</span>
          </Link>
        </HoverLift>
        <HoverLift lift={4} className="w-full min-w-0 sm:w-auto">
          <Link
            href={whatsappLink}
            className="inline-flex w-full min-w-0 items-center justify-center rounded-full border border-white/25 bg-white/5 px-4 py-2.5 text-center text-sm font-semibold text-white backdrop-blur-sm transition hover:border-[#d4af37] hover:bg-white/10 hover:text-[#f4e1a1] sm:w-auto sm:px-6 sm:py-3.5 sm:text-base"
          >
            WhatsApp
          </Link>
        </HoverLift>
      </StaggerItem>

      <StaggerItem className="min-w-0 w-full">
        <div className="grid w-full min-w-0 grid-cols-2 gap-2 sm:hidden">
          {mobileStats.map((stat, index) => (
            <motion.div
              key={stat.label}
              className="min-w-0 rounded-xl border border-white/12 bg-white/10 px-2.5 py-2.5 backdrop-blur-md"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: 0.35 + index * 0.06,
                duration: 0.45,
                ease: easeSoft,
              }}
            >
              <p className="font-heading text-base leading-none text-white sm:text-lg">
                {stat.value}
              </p>
              <p className="mt-1 text-[10px] leading-snug text-slate-200 break-words">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>

        <div className="hidden w-full min-w-0 grid-cols-2 gap-3 sm:grid sm:gap-4 xl:grid-cols-4">
          {trustStats.map((stat, index) => (
            <motion.div
              key={stat.label}
              className="min-w-0 rounded-2xl border border-white/10 bg-white/10 p-3 backdrop-blur sm:p-4"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: 0.45 + index * 0.08,
                duration: 0.55,
                ease: easeSoft,
              }}
              whileHover={
                shouldReduceMotion
                  ? undefined
                  : { y: -4, backgroundColor: "rgba(255,255,255,0.14)" }
              }
            >
              <p className="font-heading text-xl text-white sm:text-2xl">
                {stat.value}
              </p>
              <p className="mt-1 text-xs text-slate-200 sm:text-sm">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </StaggerItem>
    </Stagger>
  );
}
