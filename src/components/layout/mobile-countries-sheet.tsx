"use client";

import Link from "next/link";
import {
  AnimatePresence,
  LayoutGroup,
  motion,
  useReducedMotion,
} from "framer-motion";
import { ArrowRight, Globe2, Sparkles, X } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";

import {
  ContinentWorldMap,
  CONTINENT_META,
  CONTINENT_ORDER,
  countByContinent,
  getCountriesForContinent,
  type ContinentId,
} from "@/components/layout/continent-world-map";
import { FlagBadge } from "@/components/shared/flag-badge";
import { SafeImage } from "@/components/shared/safe-image";
import { countriesHrefForContinent } from "@/lib/continents";
import { allCountries } from "@/lib/countries";
import { easeSoft } from "@/lib/motion";

type MobileCountriesSheetProps = {
  open: boolean;
  onClose: () => void;
};

export function MobileCountriesSheet({
  open,
  onClose,
}: MobileCountriesSheetProps) {
  const [activeContinent, setActiveContinent] = useState<ContinentId>("Asia");
  const [featuredSlug, setFeaturedSlug] = useState<string | null>(null);
  const shouldReduceMotion = useReducedMotion();
  const chipRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const continentCounts = useMemo(() => countByContinent(allCountries), []);

  const PREVIEW_COUNT = 6;

  const activeCountries = useMemo(
    () => getCountriesForContinent(allCountries, activeContinent),
    [activeContinent]
  );

  const previewCountries = activeCountries.slice(0, PREVIEW_COUNT);
  const hasMoreCountries = activeCountries.length > PREVIEW_COUNT;

  const featuredCountry =
    previewCountries.find((country) => country.slug === featuredSlug) ??
    previewCountries[0] ??
    null;

  const activeMeta = CONTINENT_META[activeContinent];

  useEffect(() => {
    setFeaturedSlug(activeCountries[0]?.slug ?? null);
  }, [activeContinent, activeCountries]);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  useEffect(() => {
    const node = chipRefs.current[activeContinent];
    if (!node) return;
    node.scrollIntoView({
      behavior: shouldReduceMotion ? "auto" : "smooth",
      inline: "center",
      block: "nearest",
    });
  }, [activeContinent, shouldReduceMotion]);

  return (
    <AnimatePresence>
      {open ? (
        <>
          <motion.button
            type="button"
            aria-label="Close countries menu"
            className="fixed inset-0 z-[60] bg-[#020c11]/72 backdrop-blur-[3px]"
            initial={shouldReduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.32, ease: easeSoft }}
            onClick={onClose}
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Browse countries by continent"
            className="fixed inset-x-0 bottom-0 z-[70] flex max-h-[min(94vh,900px)] flex-col overflow-hidden rounded-t-[2rem] border border-[#d4af37]/40 shadow-[0_-40px_120px_rgba(0,0,0,0.55)]"
            style={{
              background:
                "linear-gradient(165deg, #073646 0%, #052833 28%, #041f29 62%, #021418 100%)",
            }}
            initial={
              shouldReduceMotion
                ? false
                : { y: "110%", opacity: 0.75, scale: 0.97 }
            }
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={
              shouldReduceMotion
                ? undefined
                : { y: "110%", opacity: 0.85, scale: 0.98 }
            }
            transition={{ type: "spring", stiffness: 380, damping: 34, mass: 0.9 }}
          >
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 overflow-hidden"
            >
              <div className="absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,#f5dfa1,transparent)]" />
            </div>

            <div className="relative shrink-0 px-4 pt-3">
              <motion.span
                aria-hidden
                className="mx-auto mb-3 block h-1.5 w-12 rounded-full bg-white/30"
                initial={shouldReduceMotion ? false : { scaleX: 0.4, opacity: 0 }}
                animate={{ scaleX: 1, opacity: 1 }}
                transition={{ delay: 0.05, duration: 0.35, ease: easeSoft }}
              />

              <div className="mb-3 flex items-start justify-between gap-3">
                <motion.div
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.06, duration: 0.42, ease: easeSoft }}
                  className="min-w-0"
                >
                  <div className="mb-1.5 inline-flex items-center gap-1.5 rounded-full border border-[#d4af37]/35 bg-[#d4af37]/12 px-2.5 py-1">
                    <Sparkles className="h-3 w-3 text-[#f5dfa1]" />
                    <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#f5dfa1]">
                      7 Continents
                    </span>
                  </div>
                  <h2 className="font-heading text-[1.55rem] leading-none text-white">
                    Countries
                  </h2>
                  <p className="mt-1.5 max-w-[18rem] text-sm leading-5 text-slate-300">
                    Same map zoom as desktop — tap a continent or flag pin.
                  </p>
                </motion.div>

                <motion.button
                  type="button"
                  onClick={onClose}
                  whileTap={shouldReduceMotion ? undefined : { scale: 0.88, rotate: 90 }}
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/8 text-white backdrop-blur-md transition hover:border-[#d4af37] hover:text-[#f5dfa1]"
                >
                  <X className="h-4 w-4" />
                </motion.button>
              </div>

              <LayoutGroup id="mobile-continent-cats">
                <motion.div
                  className="flex gap-2 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1, duration: 0.4, ease: easeSoft }}
                >
                  {CONTINENT_ORDER.map((id, index) => {
                    const active = id === activeContinent;
                    return (
                      <motion.button
                        key={id}
                        ref={(node) => {
                          chipRefs.current[id] = node;
                        }}
                        type="button"
                        onClick={() => setActiveContinent(id)}
                        initial={
                          shouldReduceMotion
                            ? false
                            : { opacity: 0, y: 12, scale: 0.92 }
                        }
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        transition={{
                          delay: 0.12 + index * 0.035,
                          duration: 0.36,
                          ease: easeSoft,
                        }}
                        whileTap={shouldReduceMotion ? undefined : { scale: 0.95 }}
                        className={`relative shrink-0 overflow-hidden rounded-2xl px-3.5 py-2.5 ${
                          active ? "text-[#073646]" : "text-slate-200"
                        }`}
                      >
                        {active ? (
                          <motion.span
                            layoutId="mobile-continent-pill"
                            className="absolute inset-0 rounded-2xl bg-[linear-gradient(135deg,#f5dfa1,#d4af37)] shadow-[0_12px_28px_rgba(212,175,55,0.35)]"
                            transition={{
                              type: "spring",
                              stiffness: 420,
                              damping: 30,
                            }}
                          />
                        ) : (
                          <span className="absolute inset-0 rounded-2xl border border-white/12 bg-white/[0.06]" />
                        )}
                        <span className="relative z-10 flex items-center gap-2">
                          <Globe2 className="h-3.5 w-3.5" />
                          <span className="text-[12px] font-semibold whitespace-nowrap">
                            {CONTINENT_META[id].label}
                          </span>
                          <span
                            className={`text-[10px] font-semibold ${
                              active ? "text-[#073646]/65" : "text-slate-500"
                            }`}
                          >
                            {continentCounts[id]}
                          </span>
                        </span>
                      </motion.button>
                    );
                  })}
                </motion.div>
              </LayoutGroup>
            </div>

            <div className="relative mt-3 flex min-h-0 flex-1 flex-col px-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={activeContinent}
                  initial={
                    shouldReduceMotion ? false : { opacity: 0, y: 14 }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  exit={
                    shouldReduceMotion ? undefined : { opacity: 0, y: -8 }
                  }
                  transition={{ duration: 0.28, ease: easeSoft }}
                  className="flex min-h-0 flex-1 flex-col"
                >
                  {/* Fixed height + shrink-0 so the map never collapses in the sheet flex */}
                  <div className="relative mb-3 h-[300px] w-full shrink-0 overflow-hidden rounded-[1.35rem] border border-[#d4af37]/35 bg-[#082a36] shadow-[0_16px_40px_rgba(0,0,0,0.35)]">
                    <ContinentWorldMap
                      active={activeContinent}
                      onSelect={setActiveContinent}
                      markers={previewCountries}
                      ambientMarkers={activeCountries.slice(PREVIEW_COUNT)}
                      highlightedSlug={featuredSlug}
                      onMarkerHover={setFeaturedSlug}
                      priority
                      className="h-full w-full"
                    />
                  </div>

                  {/* Same “continent focus” preview as large devices */}
                  {featuredCountry ? (
                    <Link
                      href={`/countries/${featuredCountry.slug}`}
                      onClick={onClose}
                      className="group mb-3 block overflow-hidden rounded-[1.25rem] border border-white/12 bg-black/25"
                    >
                      <div className="grid grid-cols-[1.1fr_0.9fr]">
                        <div className="relative aspect-[5/4] overflow-hidden">
                          <SafeImage
                            key={featuredCountry.slug}
                            src={featuredCountry.image}
                            alt={featuredCountry.name}
                            fill
                            sizes="55vw"
                            className="object-cover transition duration-700 group-active:scale-105"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-[#03161d] via-[#03161d]/35 to-transparent" />
                          <div className="absolute left-2.5 top-2.5">
                            <FlagBadge
                              src={featuredCountry.flagImage}
                              alt=""
                              size="sm"
                              className="shadow-lg ring-1 ring-white/30"
                            />
                          </div>
                          <div className="absolute inset-x-0 bottom-0 p-3">
                            <p className="font-heading text-lg leading-tight text-white">
                              {featuredCountry.name}
                            </p>
                            <p className="mt-0.5 text-[11px] text-slate-300">
                              Capital · {featuredCountry.capital}
                            </p>
                          </div>
                        </div>
                        <div className="relative aspect-[5/4] overflow-hidden border-l border-white/10">
                          <SafeImage
                            key={activeContinent}
                            src={activeMeta.mapImage}
                            alt={`${activeMeta.label} region`}
                            fill
                            sizes="45vw"
                            className="object-cover"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-[#03161d] via-[#03161d]/4 to-transparent" />
                          <div className="absolute inset-x-0 bottom-0 p-3">
                            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#d4af37]">
                              {activeMeta.label}
                            </p>
                            <p className="mt-1 text-xs text-slate-200">
                              {activeCountries.length
                                ? `${activeCountries.length} destinations`
                                : "No destinations"}
                            </p>
                          </div>
                        </div>
                      </div>
                    </Link>
                  ) : null}

                  <div className="mb-3 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="truncate font-heading text-lg leading-none text-white">
                        {activeMeta.label}
                      </p>
                      <p className="mt-1 line-clamp-1 text-[11px] text-slate-400">
                        {activeCountries.length
                          ? `${activeCountries.length} countries · tap a pin`
                          : activeMeta.blurb}
                      </p>
                    </div>
                    <Link
                      href={countriesHrefForContinent(activeContinent)}
                      onClick={onClose}
                      className="shrink-0 rounded-full border border-[#d4af37]/35 bg-[#d4af37]/10 px-3 py-1.5 text-[11px] font-semibold text-[#f5dfa1]"
                    >
                      All
                    </Link>
                  </div>

                  <div className="min-h-0 flex-1 space-y-2 overflow-y-auto overscroll-contain pb-2">
                    {previewCountries.length ? (
                      <>
                        {previewCountries.map((country, index) => {
                          const isFeatured =
                            featuredCountry?.slug === country.slug;
                          return (
                            <motion.div
                              key={country.slug}
                              initial={
                                shouldReduceMotion
                                  ? false
                                  : { opacity: 0, y: 14, scale: 0.97 }
                              }
                              animate={{ opacity: 1, y: 0, scale: 1 }}
                              transition={{
                                delay: shouldReduceMotion
                                  ? 0
                                  : 0.04 + index * 0.035,
                                duration: 0.32,
                                ease: easeSoft,
                              }}
                            >
                              <Link
                                href={`/countries/${country.slug}`}
                                onClick={onClose}
                                onFocus={() => setFeaturedSlug(country.slug)}
                                onTouchStart={() => setFeaturedSlug(country.slug)}
                                className={`flex items-center gap-3 rounded-[1.15rem] border p-2.5 transition ${
                                  isFeatured
                                    ? "border-[#d4af37]/55 bg-white/10 shadow-[0_12px_30px_rgba(0,0,0,0.25)]"
                                    : "border-white/10 bg-white/[0.05] active:border-[#d4af37]/45 active:bg-white/[0.09]"
                                }`}
                              >
                                <FlagBadge
                                  src={country.flagImage}
                                  alt={`${country.name} flag`}
                                  size="lg"
                                />
                                <div className="min-w-0 flex-1">
                                  <p className="truncate text-sm font-semibold text-white">
                                    {country.name}
                                  </p>
                                  <p className="truncate text-xs text-slate-400">
                                    {country.capital} · {country.subregion}
                                  </p>
                                </div>
                                <ArrowRight className="h-4 w-4 shrink-0 text-[#d4af37]" />
                              </Link>
                            </motion.div>
                          );
                        })}

                        <Link
                          href={countriesHrefForContinent(activeContinent)}
                          onClick={onClose}
                          className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#d4af37]/45 bg-[#d4af37]/12 px-4 py-3 text-sm font-semibold text-[#f5dfa1]"
                        >
                          {hasMoreCountries
                            ? `View all ${activeCountries.length} in ${activeMeta.label}`
                            : "View all countries"}
                          <ArrowRight className="h-4 w-4" />
                        </Link>
                      </>
                    ) : (
                      <div className="rounded-[1.25rem] border border-dashed border-white/15 bg-white/[0.03] px-4 py-8 text-center text-sm text-slate-300">
                        No residential destinations listed for {activeMeta.label}.
                      </div>
                    )}
                  </div>
                </motion.div>
              </AnimatePresence>

              <div className="shrink-0 pt-3">
                <Link
                  href="/contact"
                  onClick={onClose}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[linear-gradient(135deg,#f5dfa1,#d4af37)] px-4 py-3.5 text-sm font-semibold text-[#073646] shadow-[0_16px_36px_rgba(212,175,55,0.35)]"
                >
                  Free consultation
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </motion.div>
        </>
      ) : null}
    </AnimatePresence>
  );
}
