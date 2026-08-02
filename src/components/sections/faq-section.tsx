"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  HelpCircle,
  MessageCircle,
  Minus,
  Plus,
  ShieldCheck,
} from "lucide-react";

import { FloatOrb, HoverLift, Reveal } from "@/components/shared/reveal";

type FaqItem = {
  question: string;
  answer: string;
};

type FaqSectionProps = {
  faqs: FaqItem[];
  whatsappNumber: string;
};

export function FaqSection({ faqs, whatsappNumber }: FaqSectionProps) {
  const [openIndex, setOpenIndex] = useState(0);
  const shouldReduceMotion = useReducedMotion();
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    "Hello, I have a question about my visa application."
  )}`;

  return (
    <section className="relative overflow-x-clip bg-[#041f29] py-16 text-white lg:py-20">
      <div className="mesh-overlay absolute inset-0 opacity-15" />
      <FloatOrb className="absolute -left-28 top-10 h-72 w-72 rounded-full bg-[#087d8c]/25 blur-3xl" durationSec={8} />
      <FloatOrb className="absolute -right-20 bottom-0 h-80 w-80 rounded-full bg-[#d4af37]/12 blur-3xl" durationSec={10} />

      <div className="relative mx-auto grid w-full max-w-7xl gap-8 px-4 lg:grid-cols-[0.92fr_1.08fr] lg:gap-10 lg:px-8">
        <Reveal className="space-y-6 lg:sticky lg:top-28 lg:self-start" variant="blur">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#d4af37]/35 bg-white/5 px-3 py-2 text-xs text-[#f5dfa1] sm:px-4 sm:text-sm">
            <HelpCircle className="h-4 w-4" />
            Frequently Asked Questions
          </div>

          <div className="space-y-3 sm:space-y-4">
            <h2 className="font-heading max-w-xl text-2xl tracking-tight sm:text-5xl">
              Clear answers before you book a consultation.
            </h2>
            <p className="type-copy max-w-lg text-slate-300">
              Everything you need to know about visa pathways, documents,
              timelines, and how Venture Visionary supports you from Qatar.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur">
              <p className="text-3xl font-semibold text-[#d4af37]">15 min</p>
              <p className="mt-2 text-sm text-slate-300">Average expert response</p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur">
              <p className="text-3xl font-semibold text-[#d4af37]">7+</p>
              <p className="mt-2 text-sm text-slate-300">Visa categories covered</p>
            </div>
          </div>

          <div className="overflow-hidden rounded-[2rem] border border-[#d4af37]/25 bg-gradient-to-br from-[#0b4f5c] via-[#073646] to-[#052933] p-6 shadow-[0_24px_60px_rgba(0,0,0,0.28)]">
            <div className="flex items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#d4af37]/15 text-[#f5dfa1]">
                <ShieldCheck className="h-6 w-6" />
              </span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#f5dfa1]">
                  Still unsure?
                </p>
                <p className="mt-1 text-lg font-semibold text-white">
                  Talk to a visa expert
                </p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-6 text-slate-300">
              Share your destination and travel goal. We will guide the right
              pathway and document checklist.
            </p>
            <div className="mt-5 flex flex-col gap-3 sm:flex-row">
              <HoverLift lift={3}>
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#d4af37] px-5 py-3 text-sm font-semibold text-[#073646] hover:bg-white"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp Now
                </a>
              </HoverLift>
              <HoverLift lift={3}>
                <Link
                  href="/eligibility"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 px-5 py-3 text-sm font-semibold text-white hover:border-[#d4af37] hover:text-[#f5dfa1]"
                >
                  Check Eligibility
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </HoverLift>
            </div>
          </div>
        </Reveal>

        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            const number = String(index + 1).padStart(2, "0");

            return (
              <Reveal key={faq.question} delay={index * 0.06} variant="right">
                <div
                  className={`overflow-hidden rounded-[1.75rem] border transition-all duration-500 ${
                    isOpen
                      ? "border-[#d4af37]/45 bg-gradient-to-br from-[#0d5563] to-[#073646] shadow-[0_22px_50px_rgba(0,0,0,0.28)]"
                      : "border-white/10 bg-white/[0.04] hover:border-[#d4af37]/25 hover:bg-white/[0.07]"
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? -1 : index)}
                    className="flex w-full items-start gap-3 px-4 py-4 text-left sm:gap-4 sm:px-6 sm:py-6"
                  >
                    <span
                      className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-xs font-semibold sm:h-11 sm:w-11 sm:rounded-2xl sm:text-sm ${
                        isOpen
                          ? "bg-[#d4af37] text-[#073646]"
                          : "bg-white/10 text-[#f5dfa1]"
                      }`}
                    >
                      {number}
                    </span>

                    <span className="min-w-0 flex-1">
                      <span className="block text-base font-semibold leading-snug text-white sm:text-xl">
                        {faq.question}
                      </span>
                    </span>

                    <span
                      className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition sm:mt-1 sm:h-10 sm:w-10 ${
                        isOpen
                          ? "border-[#d4af37] bg-[#d4af37] text-[#073646]"
                          : "border-white/15 bg-white/5 text-[#f5dfa1]"
                      }`}
                    >
                      {isOpen ? (
                        <Minus className="h-4 w-4" />
                      ) : (
                        <Plus className="h-4 w-4" />
                      )}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen ? (
                      <motion.div
                        key="content"
                        initial={
                          shouldReduceMotion
                            ? false
                            : { height: 0, opacity: 0 }
                        }
                        animate={{ height: "auto", opacity: 1 }}
                        exit={
                          shouldReduceMotion
                            ? undefined
                            : { height: 0, opacity: 0 }
                        }
                        transition={{ duration: 0.32, ease: "easeOut" }}
                        className="overflow-hidden"
                      >
                        <div className="border-t border-white/10 px-4 pb-5 pt-1 sm:px-6 sm:pb-6">
                          <p className="pl-0 text-sm leading-7 text-slate-200 sm:pl-[3.75rem] sm:text-[15px]">
                            {faq.answer}
                          </p>
                        </div>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
