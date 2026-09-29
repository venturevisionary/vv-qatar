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
  title: string;
  description: string;
  whatsappLink: string;
  trustStats: TrustStat[];
};

/** Shared gold outline — no filled/selected CTA. */
const pillClass =
  "inline-flex items-center gap-2 rounded-full border border-[#d4af37]/55 bg-transparent px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#f5dfa1] transition hover:bg-[#d4af37]/15";

const ctaClass =
  "inline-flex w-full min-w-0 items-center justify-center rounded-full border border-[#d4af37]/60 bg-transparent px-3.5 py-2 text-center text-[11px] font-semibold text-[#f5dfa1] transition hover:bg-[#d4af37]/15 sm:w-auto sm:px-5 sm:py-2.5 sm:text-sm";

export function HomeHeroCopy({
  title,
  description,
  whatsappLink,
  trustStats,
}: HomeHeroCopyProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <Stagger
      eager
      className="relative z-10 w-full min-w-0 max-w-3xl space-y-3 sm:space-y-6 md:space-y-7"
    >
      <StaggerItem className="min-w-0 space-y-2 sm:space-y-4">
        <p className="font-display text-[1.55rem] leading-none text-[#f5dfa1] sm:text-3xl md:text-4xl">
          Venture Visionary
        </p>
        <h1 className="font-heading w-full max-w-full text-[1.7rem] font-semibold leading-tight text-white sm:text-5xl lg:text-6xl">
          {title}
        </h1>
        <p className="type-copy hidden w-full max-w-xl text-base leading-7 text-slate-100/90 sm:block sm:!text-lg sm:leading-8">
          {description}
        </p>

        <div className="hidden flex-wrap gap-2.5 pt-0.5 sm:flex">
          <Link href="#visa-consultancy" className={pillClass}>
            <Plane className="h-3.5 w-3.5" />
            Visa Consultancy
          </Link>
          <Link href="#business-consultancy" className={pillClass}>
            <BriefcaseBusiness className="h-3.5 w-3.5" />
            Business Consultancy
          </Link>
        </div>
      </StaggerItem>

      <StaggerItem className="flex min-w-0 w-full gap-1.5 sm:gap-3">
        <HoverLift lift={3} className="min-w-0 flex-1 sm:flex-none">
          <Link href="/eligibility" className={ctaClass}>
            <span className="sm:hidden">Consult</span>
            <span className="hidden sm:inline">Free Consultation</span>
          </Link>
        </HoverLift>
        <HoverLift lift={3} className="min-w-0 flex-1 sm:flex-none">
          <Link href="/services#business-setup" className={ctaClass}>
            <span className="sm:hidden">Setup</span>
            <span className="hidden sm:inline">Business Setup</span>
          </Link>
        </HoverLift>
        <HoverLift lift={3} className="min-w-0 flex-1 sm:flex-none">
          <Link href={whatsappLink} className={ctaClass}>
            <span className="sm:hidden">Chat</span>
            <span className="hidden sm:inline">WhatsApp</span>
          </Link>
        </HoverLift>
      </StaggerItem>

      {/* Stats: desktop only — keep mobile clear for background */}
      <StaggerItem className="hidden min-w-0 w-full sm:block">
        <div className="grid w-full min-w-0 grid-cols-2 gap-3 xl:grid-cols-4">
          {trustStats.map((stat, index) => (
            <motion.div
              key={stat.label}
              className="min-w-0 rounded-2xl border border-[#d4af37]/22 bg-[#d4af37]/8 p-3.5 backdrop-blur"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: 0.4 + index * 0.06,
                duration: 0.45,
                ease: easeSoft,
              }}
              whileHover={
                shouldReduceMotion
                  ? undefined
                  : { y: -3, backgroundColor: "rgba(212,175,55,0.14)" }
              }
            >
              <p className="font-heading text-xl text-[#f5dfa1] sm:text-2xl">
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
