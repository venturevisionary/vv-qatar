"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

import { easeSoft } from "@/lib/motion";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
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

export function PageHero({
  eyebrow,
  title,
  description,
  image,
  imageAlt,
}: PageHeroProps) {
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
      className="relative isolate min-h-[380px] overflow-hidden border-b border-white/10 text-white sm:min-h-[520px]"
    >
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
        className="absolute -inset-8"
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
          className="absolute inset-0"
        >
          <Image
            src={image}
            alt={imageAlt}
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
        className="relative mx-auto flex min-h-[380px] max-w-7xl flex-col justify-center px-4 py-16 sm:min-h-[520px] sm:px-6 sm:py-24 lg:px-8"
      >
        <motion.div
          variants={copyVariants}
          className="mb-5 flex items-center gap-3 sm:mb-6"
        >
          <span className="h-px w-10 bg-[#d4af37] sm:w-12" />
          <p className="type-eyebrow text-[#f5dfa1]">
            {eyebrow}
          </p>
        </motion.div>

        <motion.h1
          variants={copyVariants}
          className="font-heading max-w-4xl text-[2rem] leading-tight sm:text-6xl lg:text-7xl"
        >
          {title}
        </motion.h1>

        <motion.p
          variants={copyVariants}
          className="type-copy mt-4 max-w-3xl text-slate-100 sm:mt-6 sm:!text-lg"
        >
          {description}
        </motion.p>

        <motion.div
          variants={copyVariants}
          aria-hidden="true"
          className="mt-8 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.25em] text-white/65 sm:mt-10"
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
