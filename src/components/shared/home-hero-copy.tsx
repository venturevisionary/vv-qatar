"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";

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

  return (
    <Stagger eager className="relative z-10 max-w-3xl space-y-6 sm:space-y-8">
      <StaggerItem>
        <p className="type-eyebrow inline-flex max-w-full rounded-full border border-[#d4af37]/40 bg-white/10 px-3 py-2 text-[#f4e1a1] sm:px-4">
          {eyebrow}
        </p>
      </StaggerItem>

      <StaggerItem className="space-y-4 sm:space-y-5">
        <p className="font-display text-2xl text-[#f5dfa1] sm:text-3xl">
          Venture Visionary
        </p>
        <h1 className="font-heading max-w-4xl text-[2rem] leading-tight text-white sm:text-5xl sm:leading-tight lg:text-6xl">
          {title}
        </h1>
        <p className="type-copy max-w-2xl text-slate-100 sm:!text-lg">
          {description}
        </p>
      </StaggerItem>

      <StaggerItem className="flex flex-col gap-3 sm:flex-row sm:gap-4">
        <HoverLift lift={4}>
          <Link
            href="/eligibility"
            className="inline-flex w-full items-center justify-center rounded-full bg-[#087d8c] px-6 py-3.5 text-center text-sm font-semibold text-white transition hover:bg-[#d4af37] hover:text-[#073646] sm:w-auto sm:text-base"
          >
            Check Visa Eligibility
          </Link>
        </HoverLift>
        <HoverLift lift={4}>
          <Link
            href={whatsappLink}
            className="inline-flex w-full items-center justify-center rounded-full border border-white/20 px-6 py-3.5 text-center text-sm font-semibold text-white transition hover:border-[#d4af37] hover:bg-white/10 hover:text-[#f4e1a1] sm:w-auto sm:text-base"
          >
            Chat With Visa Expert
          </Link>
        </HoverLift>
      </StaggerItem>

      <StaggerItem>
        <div className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
          {trustStats.map((stat, index) => (
            <motion.div
              key={stat.label}
              className="rounded-2xl border border-white/10 bg-white/10 p-3 backdrop-blur sm:p-4"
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
