"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, BadgeCheck, MapPin, ShieldCheck } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

import { FloatOrb, HoverLift, Reveal } from "@/components/shared/reveal";
import type { SuccessStory } from "@/data/success-stories";
import { easeSoft } from "@/lib/motion";

type SuccessStoriesGalleryProps = {
  stories: SuccessStory[];
  eyebrow?: string;
  title?: string;
  description?: string;
  ctaHref?: string;
  ctaLabel?: string;
};

function StoryCard({ story }: { story: SuccessStory }) {
  const shouldReduceMotion = useReducedMotion();
  const badge =
    story.badgeLabel ||
    (story.pillar === "business" ? "Setup complete" : "Visa approved");

  return (
    <motion.article
      className="success-story-card group relative h-[360px] w-[240px] shrink-0 overflow-hidden rounded-[1.5rem] border border-white/15 bg-[#102f38] shadow-[0_24px_70px_rgba(0,0,0,0.28)] sm:h-[430px] sm:w-[320px] sm:rounded-[2rem]"
      whileHover={
        shouldReduceMotion
          ? undefined
          : { y: -8, scale: 1.02, transition: { duration: 0.35, ease: easeSoft } }
      }
    >
      <Image
        src={story.image}
        alt={`${story.name}, ${story.destination}`}
        fill
        sizes="(max-width: 640px) 280px, 320px"
        className="object-cover transition duration-700 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#031c24] via-[#031c24]/25 to-transparent" />
      <div className="absolute inset-x-0 top-0 flex items-center justify-between gap-3 p-5">
        <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#031c24]/70 px-3 py-2 text-xs font-semibold text-white backdrop-blur-md">
          <BadgeCheck className="h-4 w-4 text-[#f5d878]" />
          {badge}
        </span>
        <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/90 text-xl shadow-lg">
          {story.flag}
        </span>
      </div>
      <div className="absolute inset-x-0 bottom-0 p-6">
        <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-[#087d8c] px-3 py-1.5 text-xs font-semibold text-white">
          <MapPin className="h-3.5 w-3.5" />
          {story.destination}
        </div>
        <h3 className="font-heading text-2xl text-white">{story.name}</h3>
        <p className="mt-1 text-sm font-semibold text-[#f5d878]">{story.visaType}</p>
        <p className="type-meta mt-3 line-clamp-2 text-slate-200">
          {story.story.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim()}
        </p>
      </div>
    </motion.article>
  );
}

function StoryTrack({
  stories,
  reverse = false,
}: {
  stories: SuccessStory[];
  reverse?: boolean;
}) {
  const repeatedStories = [...stories, ...stories];

  return (
    <div className="success-story-marquee overflow-hidden py-3">
      <div
        className={`success-story-track flex w-max gap-5 px-2 ${
          reverse ? "success-story-track-reverse" : ""
        }`}
      >
        {repeatedStories.map((story, index) => (
          <div
            key={`${story.name}-${story.countrySlug}-${index}`}
            aria-hidden={index >= stories.length}
          >
            <StoryCard story={story} />
          </div>
        ))}
      </div>
    </div>
  );
}

export function SuccessStoriesGallery({
  stories,
  eyebrow = "Our Success Stories",
  title = "Real journeys. New destinations. Life-changing moments.",
  description = "Meet some of the people who moved forward with a clear visa plan and dedicated guidance from our Doha team.",
  ctaHref = "/contact",
  ctaLabel = "Start your story",
}: SuccessStoriesGalleryProps) {
  const midpoint = Math.ceil(stories.length / 2);
  const firstRow = stories.slice(0, midpoint);
  const secondRow = stories.slice(midpoint);

  if (stories.length === 0) return null;

  return (
    <section
      id="success-stories"
      className="relative overflow-x-clip overflow-y-visible bg-[#041f29] py-16 text-white lg:py-20"
    >
      <div className="mesh-overlay absolute inset-0 opacity-20" />
      <FloatOrb className="absolute -left-40 top-12 h-80 w-80 rounded-full bg-[#087d8c]/25 blur-3xl" durationSec={9} />
      <FloatOrb className="absolute -right-32 bottom-8 h-72 w-72 rounded-full bg-[#d4af37]/15 blur-3xl" durationSec={11} />

      <div className="relative mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 lg:flex-row lg:items-end lg:justify-between lg:gap-8 lg:px-8">
        <Reveal className="max-w-3xl" variant="blur">
          <p className="type-eyebrow text-[#d4af37]">{eyebrow}</p>
          <h2 className="font-heading mt-3 text-2xl text-white sm:text-5xl">
            {title}
          </h2>
          <p className="type-copy mt-3 max-w-2xl text-slate-300 sm:mt-4">
            {description}
          </p>
        </Reveal>

        <Reveal delay={0.12} className="flex flex-wrap gap-3">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm text-slate-200 backdrop-blur">
            <ShieldCheck className="h-4 w-4 text-[#d4af37]" />
            Client privacy protected
          </span>
          <HoverLift lift={3}>
            <Link
              href={ctaHref}
              className="inline-flex items-center gap-2 rounded-full bg-[#d4af37] px-5 py-2 text-sm font-semibold text-[#073646] hover:bg-white"
            >
              {ctaLabel}
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </HoverLift>
        </Reveal>
      </div>

      <Reveal className="relative mt-10">
        <div className="success-story-fade pointer-events-none absolute inset-y-0 left-0 z-10 w-16 sm:w-32" />
        <div className="success-story-fade success-story-fade-right pointer-events-none absolute inset-y-0 right-0 z-10 w-16 sm:w-32" />
        <StoryTrack stories={firstRow} />
        {secondRow.length > 0 ? <StoryTrack stories={secondRow} reverse /> : null}
      </Reveal>
    </section>
  );
}
