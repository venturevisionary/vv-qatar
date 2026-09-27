"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, BadgeCheck, Briefcase, MapPin, ShieldCheck } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

import { FlagBadge } from "@/components/shared/flag-badge";
import { FloatOrb, HoverLift, Reveal } from "@/components/shared/reveal";
import type { SuccessStory } from "@/data/success-stories";
import { allCountries } from "@/lib/countries";
import { easeSoft } from "@/lib/motion";

type SuccessStoriesGalleryProps = {
  stories: SuccessStory[];
  eyebrow?: string;
  title?: string;
  description?: string;
  ctaHref?: string;
  ctaLabel?: string;
};

function resolveFlagImage(story: SuccessStory) {
  if (story.flagImage) return story.flagImage;
  if (!story.countrySlug) return "https://flagcdn.com/w80/qa.png";
  return (
    allCountries.find((country) => country.slug === story.countrySlug)
      ?.flagImage || "https://flagcdn.com/w80/un.png"
  );
}

function storyHref(story: SuccessStory) {
  if (story.serviceSlug) return `/services/${story.serviceSlug}`;
  if (story.countrySlug) return `/countries/${story.countrySlug}`;
  return story.pillar === "business" ? "/services" : "/countries";
}

function StoryCard({ story }: { story: SuccessStory }) {
  const shouldReduceMotion = useReducedMotion();
  const badge =
    story.badgeLabel ||
    (story.pillar === "business" ? "Setup complete" : "Visa approved");
  const flagSrc = resolveFlagImage(story);
  const PlaceIcon = story.serviceSlug ? Briefcase : MapPin;

  return (
    <Link href={storyHref(story)} className="block">
      <motion.article
        className="success-story-card group relative h-[280px] w-[200px] shrink-0 overflow-hidden rounded-[1.25rem] border border-white/15 bg-[#102f38] shadow-[0_24px_70px_rgba(0,0,0,0.28)] sm:h-[430px] sm:w-[320px] sm:rounded-[2rem]"
        whileHover={
          shouldReduceMotion
            ? undefined
            : {
                y: -8,
                scale: 1.02,
                transition: { duration: 0.35, ease: easeSoft },
              }
        }
      >
        <Image
          src={story.image}
          alt={`${story.name}, ${story.destination}`}
          fill
          sizes="(max-width: 640px) 200px, 320px"
          className="object-cover transition duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#031c24] via-[#031c24]/3 to-transparent" />
        <div className="absolute inset-x-0 top-0 flex items-center justify-between gap-2 p-3 sm:gap-3 sm:p-5">
          <span className="inline-flex max-w-[70%] items-center gap-1.5 truncate rounded-full border border-white/20 bg-[#031c24]/70 px-2.5 py-1.5 text-[10px] font-semibold text-white backdrop-blur-md sm:max-w-none sm:gap-2 sm:px-3 sm:py-2 sm:text-xs">
            <BadgeCheck className="h-3.5 w-3.5 shrink-0 text-[#f5d878] sm:h-4 sm:w-4" />
            <span className="truncate">{badge}</span>
          </span>
          <FlagBadge
            src={flagSrc}
            alt={`${story.destination} flag`}
            size="sm"
            className="shadow-lg"
          />
        </div>
        <div className="absolute inset-x-0 bottom-0 p-3.5 sm:p-6">
          <div className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-[#087d8c] px-2.5 py-1 text-[10px] font-semibold text-white sm:mb-3 sm:gap-2 sm:px-3 sm:py-1.5 sm:text-xs">
            <PlaceIcon className="h-3 w-3 shrink-0 sm:h-3.5 sm:w-3.5" />
            <span className="line-clamp-1">{story.destination}</span>
          </div>
          <h3 className="font-heading text-lg text-white sm:text-2xl">
            {story.name}
          </h3>
          <p className="mt-0.5 text-xs font-semibold text-[#f5d878] sm:mt-1 sm:text-sm">
            {story.visaType}
          </p>
          <p className="type-meta mt-2 hidden line-clamp-2 text-slate-200 sm:mt-3 sm:block">
            {story.story.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim()}
          </p>
        </div>
      </motion.article>
    </Link>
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
    <div className="success-story-marquee overflow-hidden py-2 sm:py-3">
      <div
        className={`success-story-track flex w-max gap-3 px-2 sm:gap-5 ${
          reverse ? "success-story-track-reverse" : ""
        }`}
      >
        {repeatedStories.map((story, index) => (
          <div
            key={`${story.name}-${story.countrySlug ?? story.serviceSlug}-${index}`}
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
      className="relative overflow-x-clip overflow-y-visible bg-[#041f29] py-12 text-white sm:py-16 lg:py-20"
    >
      <div className="mesh-overlay absolute inset-0 opacity-20" />
      <FloatOrb className="absolute -left-40 top-12 h-80 w-80 rounded-full bg-[#087d8c]/25 blur-3xl" durationSec={9} />
      <FloatOrb className="absolute -right-32 bottom-8 h-72 w-72 rounded-full bg-[#d4af37]/15 blur-3xl" durationSec={11} />

      <div className="relative mx-auto flex w-full max-w-7xl flex-col gap-4 px-4 sm:gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-8 lg:px-8">
        <Reveal className="max-w-3xl" variant="blur">
          <p className="type-eyebrow text-[#d4af37]">{eyebrow}</p>
          <h2 className="font-heading mt-2 text-xl text-white sm:mt-3 sm:text-5xl">
            <span className="sm:hidden">Success stories</span>
            <span className="hidden sm:inline">{title}</span>
          </h2>
          <p className="type-copy mt-2 hidden max-w-2xl text-slate-300 sm:mt-4 sm:block">
            {description}
          </p>
        </Reveal>

        <Reveal delay={0.12} className="hidden flex-wrap gap-3 sm:flex">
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

      <Reveal className="relative mt-6 sm:mt-10">
        <div className="success-story-fade pointer-events-none absolute inset-y-0 left-0 z-10 w-10 sm:w-32" />
        <div className="success-story-fade success-story-fade-right pointer-events-none absolute inset-y-0 right-0 z-10 w-10 sm:w-32" />
        {/* Same dual-row marquee motion on mobile + desktop */}
        <StoryTrack stories={firstRow.length > 0 ? firstRow : stories} />
        {secondRow.length > 0 ? <StoryTrack stories={secondRow} reverse /> : null}
      </Reveal>

      <div className="relative mx-auto mt-5 flex justify-center px-4 sm:hidden">
        <Link
          href={ctaHref}
          className="inline-flex items-center gap-2 rounded-full bg-[#d4af37] px-4 py-2 text-xs font-semibold text-[#073646]"
        >
          {ctaLabel}
          <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </section>
  );
}
