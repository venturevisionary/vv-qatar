"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

import { easeSoft } from "@/lib/motion";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
  image?: string | null;
  imageAlt?: string;
  /** Article covers (infographics) stay fully visible instead of being cropped. */
  variant?: "default" | "article";
};

const copyVariants = {
  hidden: { opacity: 0, y: 34, filter: "blur(8px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.85,
      ease: easeSoft,
    },
  },
};

function ArticleHero({
  eyebrow,
  title,
  description,
  image,
  imageAlt,
}: Omit<PageHeroProps, "variant">) {
  return (
    <section className="relative isolate -mt-[var(--site-header-height)] overflow-x-clip overflow-y-hidden bg-[#073646] pt-[var(--site-header-height)] text-white">
      {image ? (
        <div className="relative bg-[#052833]">
          <Image
            key={image}
            src={image}
            alt={imageAlt || title}
            width={1920}
            height={1080}
            priority
            sizes="100vw"
            className="mx-auto block h-auto w-full max-w-full object-contain object-center"
          />
        </div>
      ) : null}
      <div className="relative mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
        <div className="mb-5 flex items-center gap-3">
          <span className="h-px w-10 bg-[#d4af37] sm:w-12" />
          <p className="type-eyebrow text-[#f5dfa1]">{eyebrow}</p>
        </div>
        <h1 className="font-heading max-w-4xl text-[2rem] leading-tight sm:text-5xl lg:text-6xl">
          {title}
        </h1>
        <p className="type-copy mt-4 max-w-3xl text-slate-100 sm:mt-5 sm:!text-lg">
          {description}
        </p>
      </div>
    </section>
  );
}

function DefaultHero({
  eyebrow,
  title,
  description,
  image,
  imageAlt,
}: Omit<PageHeroProps, "variant">) {
  const heroRef = useRef<HTMLElement | null>(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.06, 1.14]);
  const copyY = useTransform(scrollYProgress, [0, 1], [0, -24]);
  const overlayOpacity = useTransform(scrollYProgress, [0, 1], [0.42, 0.58]);

  return (
    <section
      ref={heroRef}
      className="relative isolate -mt-[var(--site-header-height)] min-h-[calc(300px+var(--site-header-height))] overflow-x-clip overflow-y-hidden border-b border-white/10 pt-[var(--site-header-height)] text-white sm:min-h-[calc(520px+var(--site-header-height))]"
    >
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0"
      >
        <motion.div
          style={
            shouldReduceMotion
              ? undefined
              : {
                  y: imageY,
                  scale: imageScale,
                }
          }
          className="absolute -inset-y-6 inset-x-0"
        >
          <Image
            key={image}
            src={image || "/opengraph-image.png"}
            alt={imageAlt || title}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </motion.div>
      </motion.div>

      <motion.div
        aria-hidden="true"
        style={shouldReduceMotion ? undefined : { opacity: overlayOpacity }}
        className="absolute inset-0 bg-[#031b24]/45"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(90deg,rgba(3,27,36,0.9)_0%,rgba(7,54,70,0.64)_46%,rgba(7,54,70,0.08)_100%)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_72%_35%,rgba(212,175,55,0.13),transparent_28%)]"
      />
      <div aria-hidden="true" className="mesh-overlay absolute inset-0 opacity-10" />

      <motion.div
        style={shouldReduceMotion ? undefined : { y: copyY }}
        initial="hidden"
        animate="visible"
        transition={{ staggerChildren: 0.14, delayChildren: 0.08 }}
        className="relative mx-auto flex min-h-[300px] max-w-7xl flex-col justify-center px-4 py-12 sm:min-h-[520px] sm:px-6 sm:py-24 lg:px-8"
      >
        <motion.div
          variants={copyVariants}
          className="mb-3.5 flex items-center gap-3 sm:mb-6"
        >
          <span className="h-px w-10 bg-[#d4af37] sm:w-12" />
          <p className="type-eyebrow text-[#f5dfa1]">{eyebrow}</p>
        </motion.div>

        <motion.h1
          variants={copyVariants}
          className="font-heading max-w-4xl text-[1.65rem] leading-[1.2] text-balance sm:text-6xl lg:text-7xl"
        >
          {title}
        </motion.h1>

        <motion.p
          variants={copyVariants}
          className="type-copy mt-3 max-w-3xl text-[0.94rem] leading-7 text-slate-100 sm:mt-6 sm:!text-lg"
        >
          {description}
        </motion.p>

        <motion.div
          variants={copyVariants}
          aria-hidden="true"
          className="mt-6 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.25em] text-white/65 sm:mt-10"
        >
          <span className="relative h-8 w-5 rounded-full border border-white/35">
            <motion.span
              animate={shouldReduceMotion ? undefined : { y: [5, 15, 5], opacity: [0.3, 1, 0.3] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
              className="absolute left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-[#d4af37]"
            />
          </span>
          Scroll to explore
        </motion.div>
      </motion.div>

      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#d4af37]/70 to-transparent"
      />
    </section>
  );
}

export function PageHero({ variant = "default", ...props }: PageHeroProps) {
  if (variant === "article") {
    return <ArticleHero {...props} />;
  }
  return <DefaultHero {...props} />;
}
