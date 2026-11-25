"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";

import type { PricingTier } from "@/data/digital-marketing";
import { duration, easeSoft, viewportOnce } from "@/lib/motion";
import { softenCopy } from "@/lib/seo";

const listVariants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12, delayChildren: 0.04 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: duration.base, ease: easeSoft },
  },
};

const markVariants = {
  hidden: { scaleX: 0 },
  show: {
    scaleX: 1,
    transition: { duration: duration.fast, ease: easeSoft, delay: 0.1 },
  },
};

type DigitalMarketingPricingProps = {
  title: string;
  lead: string;
  tiers: PricingTier[];
};

export function DigitalMarketingPricing({
  title,
  lead,
  tiers,
}: DigitalMarketingPricingProps) {
  const reduce = useReducedMotion();
  const columns =
    tiers.length >= 4
      ? "sm:grid-cols-2 xl:grid-cols-4"
      : "md:grid-cols-3";

  return (
    <section
      id="pricing"
      className="scroll-mt-[var(--launch-scroll-offset)] overflow-x-clip bg-[#073646] text-white"
    >
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
        <h2 className="max-w-xl break-words font-heading text-4xl text-[#f5dfa1] sm:text-5xl">
          {softenCopy(title)}
        </h2>
        <p className="type-copy mt-4 max-w-2xl text-slate-100">{softenCopy(lead)}</p>

        <motion.div
          className={`mt-10 grid grid-cols-1 items-stretch gap-4 sm:gap-5 ${columns}`}
          initial={reduce ? false : "hidden"}
          whileInView="show"
          viewport={viewportOnce}
          variants={reduce ? undefined : listVariants}
        >
          {tiers.map((tier) => (
            <motion.article
              key={tier.id}
              variants={reduce ? undefined : cardVariants}
              className={`flex h-full min-w-0 flex-col overflow-hidden rounded-[2rem] p-6 sm:p-7 ${
                tier.highlighted
                  ? "bg-[#f5dfa1] text-[#073646]"
                  : "bg-[#edf4f6] text-[#073646]"
              }`}
            >
              {tier.highlighted ? (
                <motion.span
                  aria-hidden
                  variants={reduce ? undefined : markVariants}
                  className="mb-5 block h-1 w-full origin-left bg-[#073646]"
                />
              ) : (
                <span aria-hidden className="mb-5 block h-1 w-10 bg-[#d4af37]" />
              )}
              <h3 className="break-words font-heading text-3xl leading-none sm:text-4xl">
                {softenCopy(tier.name)}
              </h3>
              <p className="mt-4 break-words font-heading text-4xl leading-none text-[#073646]">
                {softenCopy(tier.price)}
              </p>
              <p className="mt-2 text-sm text-[#073646]/70">{softenCopy(tier.period)}</p>
              <ul className="mt-6 flex-1 space-y-2.5">
                {tier.features.map((feature, featureIndex) => (
                  <li
                    key={`${tier.id}-${featureIndex}`}
                    className="flex min-w-0 gap-2.5 text-sm leading-6"
                  >
                    <span
                      className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${
                        tier.highlighted ? "bg-[#073646]" : "bg-[#d4af37]"
                      }`}
                    />
                    <span className="min-w-0 break-words">{softenCopy(feature)}</span>
                  </li>
                ))}
              </ul>
              <Link
                href="/contact"
                className={`mt-8 inline-flex w-full items-center justify-center rounded-full px-5 py-3.5 text-center text-sm font-semibold transition ${
                  tier.highlighted
                    ? "bg-[#073646] text-[#f5dfa1] hover:bg-[#041f29]"
                    : "border border-[#073646]/20 bg-white text-[#073646] hover:border-[#073646] hover:bg-[#073646] hover:text-white"
                }`}
              >
                Book a consultation
              </Link>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
