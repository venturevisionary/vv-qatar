"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Quote,
  Star,
} from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

import { Reveal } from "@/components/shared/reveal";
import { easeSoft } from "@/lib/motion";

export type ReviewCarouselItem = {
  name: string;
  role: string;
  quote: string;
  image?: string;
  rating?: number;
};

type ReviewsCarouselProps = {
  reviews: ReviewCarouselItem[];
  eyebrow?: string;
  title?: string;
  description?: string;
};

function stripHtml(value: string) {
  return value.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
}

export function ReviewsCarousel({
  reviews,
  eyebrow = "Client reviews",
  title = "Trusted by founders and families in Qatar",
  description = "Real feedback from people who worked with Venture Visionary on visas and business setup.",
}: ReviewsCarouselProps) {
  const shouldReduceMotion = useReducedMotion();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (shouldReduceMotion || reviews.length < 2) return;
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % reviews.length);
    }, 5600);
    return () => window.clearInterval(timer);
  }, [reviews.length, shouldReduceMotion]);

  if (!reviews.length) return null;

  const active = reviews[index] ?? reviews[0];
  const rating = Math.min(5, Math.max(1, active.rating ?? 5));

  function go(delta: number) {
    setIndex((current) => (current + delta + reviews.length) % reviews.length);
  }

  return (
    <section className="relative overflow-hidden border-t border-[#073646]/10 bg-[#041f29] py-14 text-white sm:py-20">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_20%_0%,rgba(8,125,140,0.28),transparent_50%),radial-gradient(ellipse_at_80%_100%,rgba(212,175,55,0.12),transparent_45%)]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#d4af37] sm:text-sm sm:tracking-[0.28em]">
            {eyebrow}
          </p>
          <h2 className="mt-3 font-heading text-2xl text-white sm:text-4xl">
            {title}
          </h2>
          <p className="mt-3 text-sm leading-7 text-slate-300 sm:text-base sm:leading-8">
            {description}
          </p>
        </Reveal>

        <div className="relative mx-auto mt-10 max-w-4xl">
          <AnimatePresence mode="wait">
            <motion.article
              key={`${active.name}-${index}`}
              initial={
                shouldReduceMotion ? false : { opacity: 0, y: 18, scale: 0.98 }
              }
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={
                shouldReduceMotion
                  ? undefined
                  : { opacity: 0, y: -12, scale: 0.98 }
              }
              transition={{ duration: 0.35, ease: easeSoft }}
              className="relative overflow-hidden rounded-[1.75rem] border border-white/12 bg-white/[0.06] p-6 shadow-[0_28px_80px_rgba(0,0,0,0.35)] backdrop-blur-md sm:rounded-[2rem] sm:p-10"
            >
              <Quote className="absolute right-6 top-6 h-10 w-10 text-[#d4af37]/35 sm:right-8 sm:top-8 sm:h-12 sm:w-12" />

              <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
                <div className="relative mx-auto h-20 w-20 shrink-0 overflow-hidden rounded-full border-2 border-[#d4af37]/55 bg-[#073646] sm:mx-0 sm:h-24 sm:w-24">
                  {active.image ? (
                    <Image
                      src={active.image}
                      alt={active.name}
                      fill
                      sizes="96px"
                      className="object-cover"
                    />
                  ) : (
                    <span className="flex h-full w-full items-center justify-center text-2xl font-semibold text-[#f5dfa1]">
                      {active.name.charAt(0)}
                    </span>
                  )}
                </div>

                <div className="min-w-0 flex-1 text-center sm:text-left">
                  <div className="mb-3 flex justify-center gap-1 sm:justify-start">
                    {Array.from({ length: 5 }, (_, i) => (
                      <Star
                        key={i}
                        className={`h-4 w-4 ${
                          i < rating
                            ? "fill-[#d4af37] text-[#d4af37]"
                            : "text-white/25"
                        }`}
                      />
                    ))}
                  </div>
                  <p className="text-base leading-8 text-slate-100 sm:text-lg sm:leading-9">
                    “{stripHtml(active.quote)}”
                  </p>
                  <p className="mt-5 font-heading text-xl text-white">
                    {active.name}
                  </p>
                  <p className="mt-1 text-sm text-[#f5dfa1]">{active.role}</p>
                </div>
              </div>
            </motion.article>
          </AnimatePresence>

          {reviews.length > 1 ? (
            <div className="mt-6 flex items-center justify-center gap-3">
              <button
                type="button"
                aria-label="Previous review"
                onClick={() => go(-1)}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white transition hover:border-[#d4af37] hover:text-[#f5dfa1]"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <div className="flex gap-2">
                {reviews.map((review, i) => (
                  <button
                    key={`${review.name}-${i}`}
                    type="button"
                    aria-label={`Go to review ${i + 1}`}
                    onClick={() => setIndex(i)}
                    className={`h-2.5 rounded-full transition ${
                      i === index
                        ? "w-7 bg-[#d4af37]"
                        : "w-2.5 bg-white/30 hover:bg-white/55"
                    }`}
                  />
                ))}
              </div>
              <button
                type="button"
                aria-label="Next review"
                onClick={() => go(1)}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white transition hover:border-[#d4af37] hover:text-[#f5dfa1]"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
