"use client";

import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { useRef } from "react";
import {
  Bell,
  Building2,
  CalendarDays,
  Eye,
  FileText,
  FolderOpen,
  Landmark,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Plane,
  Search,
  ShieldCheck,
  Sparkles,
  UserRound,
} from "lucide-react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

import { Reveal } from "@/components/shared/reveal";
import {
  aboutCta,
  aboutFounder,
  aboutHero,
  aboutPrinciples,
  aboutProcess,
  aboutStory,
  aboutTeam,
  aboutTeamIntro,
  aboutTrust,
  aboutWhy,
  defaultAboutPageContent,
} from "@/data/about";
import { siteConfig } from "@/data/site";

type AboutContent = typeof defaultAboutPageContent;

type AboutPageProps = {
  mapsEmbedUrl: string;
  mapsUrl: string;
  whatsappNumber: string;
  content?: AboutContent;
};

function Mobile({ children }: { children: ReactNode }) {
  return <span className="md:hidden">{children}</span>;
}

function Desktop({ children }: { children: ReactNode }) {
  return <span className="hidden md:inline">{children}</span>;
}

function PortraitPlaceholder({
  initials,
  className = "",
}: {
  initials: string;
  className?: string;
}) {
  return (
    <div
      className={`flex items-center justify-center bg-gradient-to-br from-[#073646] via-[#0a5a68] to-[#087d8c] text-white ${className}`}
    >
      <motion.span
        className="font-display text-5xl tracking-wide text-[#f5dfa1] sm:text-6xl"
        animate={{ scale: [1, 1.04, 1], opacity: [0.85, 1, 0.85] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
      >
        {initials}
      </motion.span>
    </div>
  );
}

function FounderPortrait({
  src,
  alt,
  shouldReduceMotion,
}: {
  src: string;
  alt: string;
  shouldReduceMotion: boolean | null;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], [-18, 18]);

  return (
    <div ref={ref} className="absolute inset-0 overflow-hidden">
      <motion.div
        className="absolute -inset-5 sm:-inset-6"
        style={shouldReduceMotion ? undefined : { y: imageY }}
      >
        <motion.div
          className="relative h-full w-full"
          initial={shouldReduceMotion ? false : { scale: 1.14, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.div
            className="relative h-full w-full"
            animate={
              shouldReduceMotion ? undefined : { scale: [1, 1.05, 1] }
            }
            transition={
              shouldReduceMotion
                ? undefined
                : {
                    duration: 14,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 1,
                  }
            }
          >
            <Image
              src={src}
              alt={alt}
              fill
              className="object-cover object-[center_22%]"
              sizes="(max-width: 1024px) 100vw, 48vw"
              priority={false}
            />
          </motion.div>
        </motion.div>
      </motion.div>

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#041f29]/55 via-transparent to-[#041f29]/15" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#041f29]/20 via-transparent to-transparent" />

      {!shouldReduceMotion && (
        <>
          <motion.div
            className="pointer-events-none absolute inset-y-8 left-0 w-px origin-top bg-gradient-to-b from-transparent via-[#d4af37]/80 to-transparent"
            initial={{ scaleY: 0, opacity: 0 }}
            whileInView={{ scaleY: 1, opacity: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.9, delay: 0.35, ease }}
          />
          <motion.div
            className="pointer-events-none absolute inset-0 skew-x-12 bg-gradient-to-r from-transparent via-white/12 to-transparent"
            initial={{ x: "-130%" }}
            whileInView={{ x: "130%" }}
            viewport={{ once: true, amount: 0.45 }}
            transition={{ duration: 1.4, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          />
        </>
      )}
    </div>
  );
}

function WhyIcon({ name }: { name: (typeof aboutWhy.reasons)[number]["icon"] }) {
  const className = "h-5 w-5";
  switch (name) {
    case "clarity":
      return <Eye className={className} />;
    case "person":
      return <UserRound className={className} />;
    case "documents":
      return <FileText className={className} />;
    case "location":
      return <MapPin className={className} />;
    case "message":
      return <MessageCircle className={className} />;
    case "shield":
      return <ShieldCheck className={className} />;
  }
}

function StepIcon({ name }: { name: (typeof aboutProcess.steps)[number]["icon"] }) {
  const className = "h-5 w-5";
  switch (name) {
    case "calendar":
      return <CalendarDays className={className} />;
    case "search":
      return <Search className={className} />;
    case "folder":
      return <FolderOpen className={className} />;
    case "plane":
      return <Plane className={className} />;
    case "bell":
      return <Bell className={className} />;
  }
}

const ease = [0.22, 1, 0.36, 1] as const;

const heroContainer = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.1, delayChildren: 0.12 },
  },
};

const heroItem = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease },
  },
};

export function AboutPageView({
  mapsEmbedUrl,
  mapsUrl,
  whatsappNumber,
  content,
}: AboutPageProps) {
  const hero = content?.hero ?? aboutHero;
  const story = content?.story ?? aboutStory;
  const founder = content?.founder ?? aboutFounder;
  const teamIntro = content?.teamIntro ?? aboutTeamIntro;
  const team = content?.team ?? aboutTeam;
  const principles = content?.principles ?? aboutPrinciples;
  const why = content?.why ?? aboutWhy;
  const process = content?.process ?? aboutProcess;
  const trust = content?.trust ?? aboutTrust;
  const cta = content?.cta ?? aboutCta;

  const shouldReduceMotion = useReducedMotion();
  const heroRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.05, 1.14]);

  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    "Hello, I want to book a free visa consultation."
  )}`;

  return (
    <div className="brand-surface text-[#073646]">
      {/* Hero */}
      <section ref={heroRef} className="hero-grid relative min-h-[72vh] overflow-hidden sm:min-h-[78vh]">
        <motion.div
          className="absolute -inset-6"
          style={
            shouldReduceMotion
              ? undefined
              : { y: imageY, scale: imageScale }
          }
        >
          <Image
            src={hero.image}
            alt={hero.imageAlt}
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#041f29]/95 via-[#073646]/88 to-[#073646]/45" />
        <div className="mesh-overlay absolute inset-0 opacity-20" />

        {!shouldReduceMotion && (
          <>
            <motion.div
              className="pointer-events-none absolute -left-16 top-24 h-48 w-48 rounded-full bg-[#d4af37]/15 blur-3xl"
              animate={{ opacity: [0.35, 0.65, 0.35], scale: [1, 1.15, 1] }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div
              className="pointer-events-none absolute -right-10 bottom-20 h-56 w-56 rounded-full bg-[#087d8c]/25 blur-3xl"
              animate={{ opacity: [0.3, 0.55, 0.3], x: [0, -18, 0] }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            />
          </>
        )}

        <div className="relative mx-auto flex min-h-[72vh] w-full max-w-7xl flex-col justify-end px-4 pb-12 pt-28 sm:min-h-[78vh] sm:px-6 sm:pb-20 sm:pt-32 lg:px-8 lg:pb-24">
          <motion.div
            className="max-w-3xl space-y-4 sm:space-y-6"
            variants={shouldReduceMotion ? undefined : heroContainer}
            initial={shouldReduceMotion ? undefined : "hidden"}
            animate={shouldReduceMotion ? undefined : "show"}
          >
            <motion.p
              variants={shouldReduceMotion ? undefined : heroItem}
              className="type-eyebrow text-[#f5dfa1]"
            >
              {hero.eyebrow}
            </motion.p>
            <motion.h1
              variants={shouldReduceMotion ? undefined : heroItem}
              className="font-display text-[2.1rem] leading-[1.1] text-white sm:text-5xl lg:text-6xl"
            >
              {siteConfig.name}
            </motion.h1>
            <motion.p
              variants={shouldReduceMotion ? undefined : heroItem}
              className="type-lead max-w-2xl text-xl text-[#f5dfa1] sm:text-2xl lg:text-[1.85rem]"
            >
              <Mobile>{hero.titleMobile}</Mobile>
              <Desktop>{hero.title}</Desktop>
            </motion.p>
            <motion.p
              variants={shouldReduceMotion ? undefined : heroItem}
              className="type-copy max-w-2xl text-slate-200"
            >
              <Mobile>{hero.descriptionMobile}</Mobile>
              <Desktop>{hero.description}</Desktop>
            </motion.p>
            <motion.p
              variants={shouldReduceMotion ? undefined : heroItem}
              className="type-copy hidden max-w-2xl text-slate-300 md:block"
            >
              {hero.supportLine}
            </motion.p>

            <motion.div
              variants={shouldReduceMotion ? undefined : heroItem}
              className="flex flex-col gap-3 pt-1 sm:flex-row sm:gap-4"
            >
              <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
                <Link
                  href="/contact"
                  className="inline-flex w-full items-center justify-center rounded-full bg-[#d4af37] px-6 py-3.5 text-sm font-semibold text-[#073646] transition hover:bg-white sm:w-auto sm:text-base"
                >
                  <Mobile>Book Consultation</Mobile>
                  <Desktop>Book a Free Consultation</Desktop>
                </Link>
              </motion.div>
              <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/25 px-6 py-3.5 text-sm font-semibold text-white transition hover:border-[#d4af37] hover:text-[#f5dfa1] sm:w-auto sm:text-base"
                >
                  <MessageCircle className="h-4 w-4" />
                  <Mobile>WhatsApp</Mobile>
                  <Desktop>Chat on WhatsApp</Desktop>
                </a>
              </motion.div>
            </motion.div>

            <motion.p
              variants={shouldReduceMotion ? undefined : heroItem}
              className="type-meta pt-1 text-slate-300"
            >
              <Mobile>{hero.trustLineMobile}</Mobile>
              <Desktop>{hero.trustLine}</Desktop>
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Our Story */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
          <Reveal className="space-y-3 sm:space-y-4 lg:sticky lg:top-28 lg:self-start">
            <p className="type-eyebrow text-[#087d8c]">{story.eyebrow}</p>
            <h2 className="font-heading text-[1.75rem] sm:text-4xl">
              <Mobile>{story.titleMobile}</Mobile>
              <Desktop>{story.title}</Desktop>
            </h2>
            <motion.div
              className="inline-flex items-center gap-2 rounded-full border border-[#073646]/10 bg-white px-4 py-2 text-sm text-[#073646]"
              whileHover={{ scale: 1.03 }}
            >
              <Landmark className="h-4 w-4 text-[#d4af37]" />
              Est. {story.established}
            </motion.div>
          </Reveal>

          <div className="space-y-4 sm:space-y-5">
            {story.paragraphsMobile.map((paragraph, index) => (
              <Reveal key={`m-${index}`} delay={index * 0.08} className="md:hidden">
                <p className="type-copy text-slate-600">{paragraph}</p>
              </Reveal>
            ))}
            {story.paragraphs.map((paragraph, index) => (
              <Reveal
                key={`d-${index}`}
                delay={index * 0.08}
                className="hidden md:block"
              >
                <p className="type-copy text-slate-600">{paragraph}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Founder & Team */}
      <section className="relative overflow-hidden bg-[#041f29] py-12 text-white sm:py-16 lg:py-20">
        <div className="mesh-overlay absolute inset-0 opacity-10" />
        {!shouldReduceMotion && (
          <>
            <motion.div
              className="absolute -left-24 top-10 h-64 w-64 rounded-full bg-[#087d8c]/20 blur-3xl"
              animate={{ opacity: [0.25, 0.5, 0.25], scale: [1, 1.1, 1] }}
              transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div
              className="absolute -right-16 bottom-0 h-72 w-72 rounded-full bg-[#d4af37]/10 blur-3xl"
              animate={{ opacity: [0.2, 0.4, 0.2], x: [0, -20, 0] }}
              transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            />
          </>
        )}

        <div className="relative mx-auto max-w-7xl space-y-10 px-4 sm:px-6 lg:space-y-16 lg:px-8">
          <Reveal className="max-w-3xl space-y-3 sm:space-y-4">
            <p className="type-eyebrow text-[#f5dfa1]">{teamIntro.eyebrow}</p>
            <h2 className="font-heading text-[1.75rem] sm:text-4xl lg:text-5xl">
              <Mobile>{teamIntro.titleMobile}</Mobile>
              <Desktop>{teamIntro.title}</Desktop>
            </h2>
            <p className="type-copy text-slate-300">
              <Mobile>{teamIntro.descriptionMobile}</Mobile>
              <Desktop>{teamIntro.description}</Desktop>
            </p>
          </Reveal>

          <Reveal variant="scale">
            <div className="grid overflow-hidden rounded-[1.5rem] border border-white/10 bg-white/[0.04] sm:rounded-[1.75rem] lg:grid-cols-[0.95fr_1.05fr]">
              <motion.div
                className="group relative min-h-[260px] sm:min-h-[420px]"
                initial={shouldReduceMotion ? false : { opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.7, ease }}
              >
                {founder.image ? (
                  <FounderPortrait
                    src={founder.image}
                    alt={`${founder.name}, ${founder.role}`}
                    shouldReduceMotion={shouldReduceMotion}
                  />
                ) : (
                  <PortraitPlaceholder
                    initials={founder.initials}
                    className="absolute inset-0"
                  />
                )}
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/55 to-transparent p-5 sm:p-6 lg:hidden">
                  <p className="type-eyebrow text-[#f5dfa1]">Founder</p>
                  <p className="font-heading mt-1 text-2xl">{founder.name}</p>
                </div>
              </motion.div>

              <motion.div
                className="space-y-4 p-5 sm:space-y-5 sm:p-8 lg:p-10"
                initial={shouldReduceMotion ? false : { opacity: 0, x: 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.7, delay: 0.08, ease }}
              >
                <div className="hidden lg:block">
                  <p className="type-eyebrow text-[#f5dfa1]">Founder Profile</p>
                  <h3 className="font-heading mt-3 text-3xl">{founder.name}</h3>
                  <p className="type-eyebrow mt-3 !tracking-[0.16em] text-[#d4af37]">
                    {founder.role}
                  </p>
                </div>
                <div className="lg:hidden">
                  <p className="type-eyebrow !tracking-[0.14em] text-[#d4af37]">
                    {founder.role}
                  </p>
                </div>

                <div className="space-y-4 border-l-2 border-[#d4af37]/50 pl-4 sm:pl-5">
                  <p className="type-copy text-slate-300 md:hidden">
                    “{founder.quoteMobile}”
                  </p>
                  {founder.quote.map((paragraph, index) => (
                    <p
                      key={paragraph.slice(0, 40)}
                      className="type-copy hidden text-slate-300 md:block"
                    >
                      {index === 0 ? `“${paragraph}` : paragraph}
                      {index === founder.quote.length - 1 ? "”" : ""}
                    </p>
                  ))}
                </div>
              </motion.div>
            </div>
          </Reveal>

          <div>
            <Reveal>
              <p className="type-eyebrow text-[#f5dfa1]">Our Team</p>
              <h3 className="font-heading mt-2 text-xl sm:mt-3 sm:text-3xl">
                <Mobile>Honesty, clarity, and client care.</Mobile>
                <Desktop>
                  Guidance built on honesty, clarity, and genuine client care.
                </Desktop>
              </h3>
            </Reveal>

            <div className="mt-6 grid gap-4 sm:mt-8 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
              {team.map((member, index) => (
                <Reveal key={member.id} delay={index * 0.08} variant="scale">
                  <motion.article
                    className="flex h-full flex-col overflow-hidden rounded-[1.35rem] border border-white/10 bg-white/[0.05] sm:rounded-[1.5rem]"
                    whileHover={
                      shouldReduceMotion
                        ? undefined
                        : { y: -6, borderColor: "rgba(212,175,55,0.35)" }
                    }
                    transition={{ duration: 0.3 }}
                  >
                    <div className="relative aspect-[5/4] w-full sm:aspect-[4/5]">
                      {member.image ? (
                        <Image
                          src={member.image}
                          alt={member.name ?? member.role}
                          fill
                          className="object-cover"
                          sizes="(max-width: 1024px) 100vw, 33vw"
                        />
                      ) : (
                        <PortraitPlaceholder
                          initials={member.initials}
                          className="absolute inset-0"
                        />
                      )}
                    </div>
                    <div className="flex flex-1 flex-col gap-1.5 p-4 sm:gap-2 sm:p-6">
                      <h4 className="font-heading text-lg text-white sm:text-xl">
                        {member.name ?? (
                          <>
                            <Mobile>{member.roleMobile}</Mobile>
                            <Desktop>{member.role}</Desktop>
                          </>
                        )}
                      </h4>
                      {member.name ? (
                        <p className="type-eyebrow !tracking-[0.14em] text-[#d4af37]">
                          <Mobile>{member.roleMobile}</Mobile>
                          <Desktop>{member.role}</Desktop>
                        </p>
                      ) : null}
                      <p className="type-copy mt-1 text-slate-300">
                        <Mobile>{member.bioMobile}</Mobile>
                        <Desktop>{member.bio}</Desktop>
                      </p>
                    </div>
                  </motion.article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Working Principles */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <Reveal className="max-w-2xl space-y-2 sm:space-y-3">
          <p className="type-eyebrow text-[#087d8c]">Our Working Principles</p>
          <h2 className="font-heading text-[1.75rem] sm:text-4xl">
            How we show up for every client.
          </h2>
        </Reveal>

        <div className="mt-8 grid gap-3 sm:mt-10 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
          {principles.map((principle, index) => (
            <Reveal key={principle.title} delay={index * 0.07} variant="up">
              <motion.div
                className="h-full border-t-2 border-[#d4af37] bg-white/70 px-4 py-5 sm:px-5 sm:py-6"
                whileHover={shouldReduceMotion ? undefined : { y: -4 }}
              >
                <motion.p
                  className="font-display text-3xl text-[#087d8c]/30 sm:text-4xl"
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.15 + index * 0.05, duration: 0.5 }}
                >
                  {String(index + 1).padStart(2, "0")}
                </motion.p>
                <h3 className="font-heading mt-2 text-lg text-[#073646] sm:mt-3 sm:text-xl">
                  {principle.title}
                </h3>
                <p className="type-copy mt-2 text-slate-600">
                  <Mobile>{principle.descriptionMobile}</Mobile>
                  <Desktop>{principle.description}</Desktop>
                </p>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Why clients choose us */}
      <section className="bg-white/60 py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
            <Reveal className="space-y-3 sm:space-y-4 lg:sticky lg:top-28 lg:self-start">
              <p className="type-eyebrow text-[#087d8c]">{why.eyebrow}</p>
              <h2 className="font-heading text-[1.75rem] sm:text-4xl">
                <Mobile>{why.titleMobile}</Mobile>
                <Desktop>{why.title}</Desktop>
              </h2>
              <p className="type-copy text-slate-600">
                <Mobile>{why.descriptionMobile}</Mobile>
                <Desktop>{why.description}</Desktop>
              </p>
            </Reveal>

            <div className="grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
              {why.reasons.map((reason, index) => (
                <Reveal key={reason.title} delay={index * 0.05} variant="scale">
                  <motion.article
                    className="h-full rounded-[1.25rem] border border-[#073646]/8 bg-[#edf4f6] p-4 sm:rounded-[1.35rem] sm:p-5"
                    whileHover={
                      shouldReduceMotion
                        ? undefined
                        : {
                            y: -5,
                            borderColor: "rgba(8,125,140,0.35)",
                            boxShadow: "0 18px 40px rgba(7,54,70,0.08)",
                          }
                    }
                    transition={{ duration: 0.28 }}
                  >
                    <motion.span
                      className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-[#073646] text-[#f5dfa1] sm:h-11 sm:w-11"
                      whileHover={
                        shouldReduceMotion ? undefined : { rotate: [-4, 4, 0] }
                      }
                      transition={{ duration: 0.45 }}
                    >
                      <WhyIcon name={reason.icon} />
                    </motion.span>
                    <h3 className="font-heading mt-3 text-base text-[#073646] sm:mt-4 sm:text-lg">
                      <Mobile>{reason.titleMobile}</Mobile>
                      <Desktop>{reason.title}</Desktop>
                    </h3>
                    <p className="type-copy mt-1.5 text-slate-600 sm:mt-2">
                      <Mobile>{reason.descriptionMobile}</Mobile>
                      <Desktop>{reason.description}</Desktop>
                    </p>
                  </motion.article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <Reveal className="mx-auto max-w-3xl space-y-3 text-center sm:space-y-4">
          <p className="type-eyebrow text-[#087d8c]">{process.eyebrow}</p>
          <h2 className="font-heading text-[1.75rem] sm:text-4xl">
            <Mobile>{process.titleMobile}</Mobile>
            <Desktop>{process.title}</Desktop>
          </h2>
          <p className="type-copy text-slate-600">
            <Mobile>{process.descriptionMobile}</Mobile>
            <Desktop>{process.description}</Desktop>
          </p>
        </Reveal>

        {/* Mobile vertical timeline */}
        <div className="relative mt-10 space-y-5 lg:hidden">
          <motion.div
            className="absolute bottom-2 left-[1.35rem] top-2 w-px origin-top bg-gradient-to-b from-[#d4af37] via-[#087d8c] to-[#073646]/20"
            initial={shouldReduceMotion ? false : { scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 1.1, ease }}
          />
          {process.steps.map((step, index) => (
            <Reveal key={step.number} delay={index * 0.08} variant="left">
              <div className="relative flex gap-3.5 pl-1">
                <motion.span
                  className="relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#073646] font-display text-sm text-[#f5dfa1] shadow-[0_0_0_4px_rgba(237,244,246,1)]"
                  whileInView={
                    shouldReduceMotion
                      ? undefined
                      : { scale: [0.7, 1.08, 1] }
                  }
                  viewport={{ once: true }}
                  transition={{ duration: 0.55, delay: index * 0.05 }}
                >
                  {step.number}
                </motion.span>
                <div className="flex-1 pb-1">
                  <div className="mb-1.5 inline-flex items-center gap-2 text-[#087d8c]">
                    <StepIcon name={step.icon} />
                    <h3 className="font-heading text-base text-[#073646]">
                      {step.titleMobile}
                    </h3>
                  </div>
                  <p className="type-copy text-slate-600">{step.descriptionMobile}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Desktop horizontal timeline */}
        <div className="relative mt-14 hidden lg:block">
          <motion.div
            className="absolute left-[6%] right-[6%] top-7 h-px origin-left bg-gradient-to-r from-[#d4af37] via-[#087d8c] to-[#073646]/20"
            initial={shouldReduceMotion ? false : { scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 1.1, ease }}
          />
          <div className="grid grid-cols-5 gap-4">
            {process.steps.map((step, index) => (
              <Reveal key={step.number} delay={index * 0.08} variant="up">
                <div className="relative flex flex-col items-center text-center">
                  <motion.span
                    className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full border-2 border-[#d4af37] bg-white font-display text-lg text-[#073646]"
                    whileHover={shouldReduceMotion ? undefined : { scale: 1.08 }}
                  >
                    {step.number}
                  </motion.span>
                  <span className="mt-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#073646] text-[#f5dfa1]">
                    <StepIcon name={step.icon} />
                  </span>
                  <h3 className="font-heading mt-3 text-base text-[#073646]">
                    {step.title}
                  </h3>
                  <p className="type-meta mt-2 text-slate-600">{step.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal className="mt-8 flex flex-col items-center gap-4 sm:mt-10 sm:gap-5">
          <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.98 }}>
            <Link
              href="/contact"
              className="inline-flex rounded-full bg-[#073646] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#d4af37] hover:text-[#073646]"
            >
              <Mobile>Book Consultation</Mobile>
              <Desktop>Book a Free Consultation</Desktop>
            </Link>
          </motion.div>
          <p className="type-meta max-w-3xl text-center text-slate-500">
            <Mobile>{process.noteMobile}</Mobile>
            <Desktop>{process.note}</Desktop>
          </p>
        </Reveal>
      </section>

      {/* Trust & Transparency */}
      <section className="bg-[#041f29] py-12 text-white sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl space-y-6 px-4 sm:px-6 lg:space-y-10 lg:px-8">
          <Reveal className="max-w-3xl space-y-3 sm:space-y-4">
            <p className="type-eyebrow text-[#f5dfa1]">{trust.eyebrow}</p>
            <h2 className="font-heading text-[1.75rem] sm:text-4xl">
              <Mobile>{trust.titleMobile}</Mobile>
              <Desktop>{trust.title}</Desktop>
            </h2>
            <p className="type-copy text-slate-300">
              <Mobile>{trust.descriptionMobile}</Mobile>
              <Desktop>{trust.description}</Desktop>
            </p>
          </Reveal>

          <div className="grid gap-4 sm:gap-5 lg:grid-cols-2">
            <Reveal variant="left">
              <article className="h-full overflow-hidden rounded-[1.5rem] border border-white/10 bg-white/[0.04] sm:rounded-[1.75rem]">
                <div className="space-y-3 p-5 sm:p-7">
                  <div className="inline-flex items-center gap-2 text-[#f5dfa1]">
                    <MapPin className="h-4 w-4" />
                    <p className="type-eyebrow">{trust.office.title}</p>
                  </div>
                  <p className="type-copy text-slate-300">
                    <Mobile>{trust.office.descriptionMobile}</Mobile>
                    <Desktop>{trust.office.description}</Desktop>
                  </p>
                  <div className="space-y-1 text-sm text-white">
                    {trust.office.lines.map((line) => (
                      <p key={line}>{line}</p>
                    ))}
                  </div>
                  <p className="hidden text-sm font-medium text-[#d4af37] sm:block">
                    {trust.office.mapLabel}
                  </p>
                </div>
                <div className="relative h-48 w-full sm:h-64">
                  <iframe
                    title={trust.office.mapLabel}
                    src={mapsEmbedUrl}
                    className="absolute inset-0 h-full w-full border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    allowFullScreen
                  />
                </div>
                <div className="border-t border-white/10 px-5 py-3.5 sm:px-6 sm:py-4">
                  <a
                    href={mapsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-sm font-semibold text-[#f5dfa1] hover:text-[#d4af37]"
                  >
                    Open in Google Maps
                  </a>
                </div>
              </article>
            </Reveal>

            <div className="grid gap-4 sm:gap-5">
              <Reveal delay={0.06} variant="right">
                <article className="rounded-[1.5rem] border border-white/10 bg-white/[0.04] p-5 sm:rounded-[1.75rem] sm:p-7">
                  <div className="inline-flex items-center gap-2 text-[#f5dfa1]">
                    <Building2 className="h-4 w-4" />
                    <p className="type-eyebrow">
                      <Mobile>{trust.business.titleMobile}</Mobile>
                      <Desktop>{trust.business.title}</Desktop>
                    </p>
                  </div>
                  <dl className="mt-4 space-y-2.5 sm:mt-5 sm:space-y-3">
                    {trust.business.rows.map((row) => (
                      <div
                        key={row.label}
                        className="flex flex-col gap-0.5 border-b border-white/10 pb-2.5 last:border-0 last:pb-0 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4 sm:pb-3"
                      >
                        <dt className="type-meta uppercase tracking-[0.16em] text-slate-400">
                          {row.label}
                        </dt>
                        <dd className="font-heading text-base text-white sm:text-lg sm:text-right">
                          {"href" in row && row.href ? (
                            <a href={row.href} className="hover:text-[#f5dfa1]">
                              {row.value}
                            </a>
                          ) : (
                            row.value
                          )}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </article>
              </Reveal>

              <Reveal delay={0.1} variant="right">
                <article className="rounded-[1.5rem] border border-white/10 bg-white/[0.04] p-5 sm:rounded-[1.75rem] sm:p-7">
                  <div className="inline-flex items-center gap-2 text-[#f5dfa1]">
                    <ShieldCheck className="h-4 w-4" />
                    <p className="type-eyebrow">Our Commitment</p>
                  </div>
                  <div className="mt-4 grid gap-3 sm:mt-5 sm:grid-cols-2 sm:gap-4">
                    {trust.commitments.map((item, index) => (
                      <motion.div
                        key={item.title}
                        initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.05 * index, duration: 0.45 }}
                      >
                        <h3 className="font-heading text-base text-white sm:text-lg">
                          <Mobile>{item.titleMobile}</Mobile>
                          <Desktop>{item.title}</Desktop>
                        </h3>
                        <p className="type-copy mt-1 text-slate-300 sm:mt-1.5">
                          <Mobile>{item.descriptionMobile}</Mobile>
                          <Desktop>{item.description}</Desktop>
                        </p>
                      </motion.div>
                    ))}
                  </div>
                </article>
              </Reveal>
            </div>
          </div>

          <Reveal variant="scale">
            <article className="rounded-[1.5rem] border border-dashed border-[#d4af37]/35 bg-white/[0.03] p-5 sm:rounded-[1.75rem] sm:p-8">
              <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between lg:gap-6">
                <div className="max-w-2xl space-y-2 sm:space-y-3">
                  <div className="inline-flex items-center gap-2 text-[#f5dfa1]">
                    <Sparkles className="h-4 w-4" />
                    <p className="type-eyebrow">Client Feedback</p>
                  </div>
                  <h3 className="font-heading text-xl sm:text-3xl">
                    <Mobile>Real stories, with permission.</Mobile>
                    <Desktop>Real stories, shared with permission.</Desktop>
                  </h3>
                  <p className="type-copy text-slate-300">
                    <Mobile>
                      Only genuine reviews. See success stories or Google reviews.
                    </Mobile>
                    <Desktop>
                      We only publish genuine client reviews. Explore verified success
                      journeys on our site, or visit our Google Business profile for
                      public feedback.
                    </Desktop>
                  </p>
                </div>
                <div className="flex flex-col gap-3 sm:flex-row">
                  <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
                    <Link
                      href="/#success-stories"
                      className="inline-flex w-full items-center justify-center rounded-full bg-[#d4af37] px-5 py-3 text-sm font-semibold text-[#073646] hover:bg-white sm:w-auto"
                    >
                      <Mobile>Client Stories</Mobile>
                      <Desktop>Read More Client Stories</Desktop>
                    </Link>
                  </motion.div>
                  <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
                    <a
                      href={mapsUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex w-full items-center justify-center rounded-full border border-white/20 px-5 py-3 text-sm font-semibold text-white hover:border-[#d4af37] hover:text-[#f5dfa1] sm:w-auto"
                    >
                      Google Reviews
                    </a>
                  </motion.div>
                </div>
              </div>
            </article>
          </Reveal>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative overflow-hidden py-14 sm:py-20 lg:py-24">
        <div className="absolute inset-0 bg-gradient-to-br from-[#edf4f6] via-white to-[#e7f2f4]" />
        {!shouldReduceMotion && (
          <>
            <motion.div
              className="absolute -right-20 top-0 h-72 w-72 rounded-full bg-[#d4af37]/15 blur-3xl"
              animate={{ opacity: [0.3, 0.55, 0.3], scale: [1, 1.12, 1] }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div
              className="absolute -left-16 bottom-0 h-64 w-64 rounded-full bg-[#087d8c]/15 blur-3xl"
              animate={{ opacity: [0.25, 0.5, 0.25], x: [0, 16, 0] }}
              transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
            />
          </>
        )}

        <Reveal
          className="relative mx-auto max-w-3xl space-y-4 px-4 text-center sm:space-y-5 sm:px-6"
          variant="blur"
        >
          <p className="type-eyebrow text-[#087d8c]">{cta.eyebrow}</p>
          <h2 className="font-heading text-[1.85rem] sm:text-4xl lg:text-5xl">
            <Mobile>{cta.titleMobile}</Mobile>
            <Desktop>{cta.title}</Desktop>
          </h2>
          <p className="type-copy text-slate-600">
            <Mobile>{cta.descriptionMobile}</Mobile>
            <Desktop>{cta.description}</Desktop>
          </p>
          <p className="font-heading text-base text-[#073646] sm:text-xl">
            <Mobile>{cta.supportLineMobile}</Mobile>
            <Desktop>{cta.supportLine}</Desktop>
          </p>

          <div className="flex flex-col justify-center gap-3 pt-1 sm:flex-row sm:gap-4 sm:pt-2">
            <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.98 }}>
              <Link
                href="/contact"
                className="inline-flex w-full items-center justify-center rounded-full bg-[#073646] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#d4af37] hover:text-[#073646] sm:w-auto"
              >
                <Mobile>Book Consultation</Mobile>
                <Desktop>Book a Free Consultation</Desktop>
              </Link>
            </motion.div>
            <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.98 }}>
              <a
                href={whatsappLink}
                target="_blank"
                rel="noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#073646]/20 px-6 py-3.5 text-sm font-semibold text-[#073646] transition hover:border-[#087d8c] hover:text-[#087d8c] sm:w-auto"
              >
                <MessageCircle className="h-4 w-4" />
                <Mobile>WhatsApp</Mobile>
                <Desktop>Chat on WhatsApp</Desktop>
              </a>
            </motion.div>
          </div>

          <p className="type-meta pt-1 text-slate-500">
            <Mobile>{cta.trustLineMobile}</Mobile>
            <Desktop>{cta.trustLine}</Desktop>
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2 text-sm text-slate-500 sm:gap-4 sm:pt-4">
            <span className="inline-flex items-center gap-1.5">
              <Mail className="h-4 w-4 text-[#087d8c]" />
              {siteConfig.contactEmail}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Phone className="h-4 w-4 text-[#087d8c]" />
              {siteConfig.phoneNumber}
            </span>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
