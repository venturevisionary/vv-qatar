"use client";

import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ChevronDown, Globe2, MapPinned } from "lucide-react";
import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import { createPortal } from "react-dom";

import {
  ContinentWorldMap,
  CONTINENT_META,
  CONTINENT_ORDER,
  countByContinent,
  getContinentId,
  getCountriesForContinent,
  type ContinentId,
} from "@/components/layout/continent-world-map";
import { FlagBadge } from "@/components/shared/flag-badge";
import { SafeImage } from "@/components/shared/safe-image";
import { countriesHrefForContinent } from "@/lib/continents";
import { allCountries, type DirectoryCountry } from "@/lib/countries";
import { easeSoft } from "@/lib/motion";

type CountriesNavMenuProps = {
  /** Optional curated list for featured preview; full directory uses allCountries. */
  countries?: DirectoryCountry[];
};

export function CountriesNavMenu({ countries }: CountriesNavMenuProps) {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [activeContinent, setActiveContinent] = useState<ContinentId>("Asia");
  const [featuredSlug, setFeaturedSlug] = useState<string | null>(null);
  const [panelStyle, setPanelStyle] = useState<CSSProperties>({});
  const rootRef = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const continentCounts = useMemo(() => countByContinent(allCountries), []);

  const PREVIEW_COUNT = 6;

  const activeCountries = useMemo(() => {
    const inContinent = getCountriesForContinent(allCountries, activeContinent);
    const popular = (countries?.length ? countries : []).filter(
      (country) => getContinentId(country) === activeContinent
    );
    const seen = new Set<string>();
    const ordered: DirectoryCountry[] = [];
    for (const country of [...popular, ...inContinent]) {
      if (seen.has(country.slug)) continue;
      seen.add(country.slug);
      ordered.push(country);
    }
    return ordered;
  }, [activeContinent, countries]);

  const previewCountries = activeCountries.slice(0, PREVIEW_COUNT);
  const hasMoreCountries = activeCountries.length > PREVIEW_COUNT;

  const featuredCountry =
    previewCountries.find((country) => country.slug === featuredSlug) ??
    previewCountries[0] ??
    null;

  const activeMeta = CONTINENT_META[activeContinent];

  useEffect(() => {
    setMounted(true);
    return () => {
      if (closeTimer.current) clearTimeout(closeTimer.current);
    };
  }, []);

  useEffect(() => {
    setFeaturedSlug(activeCountries[0]?.slug ?? null);
  }, [activeContinent, activeCountries]);

  function updatePanelPosition() {
    const trigger = rootRef.current;
    if (!trigger) return;

    const rect = trigger.getBoundingClientRect();
    const panelWidth = Math.min(1120, window.innerWidth - 24);
    const left = Math.min(
      Math.max(12, rect.left + rect.width / 2 - panelWidth / 2),
      window.innerWidth - panelWidth - 12
    );

    setPanelStyle({
      position: "fixed",
      top: rect.bottom,
      left,
      width: panelWidth,
      zIndex: 200,
      paddingTop: 10,
    });
  }

  function openMenu() {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
    updatePanelPosition();
    setOpen(true);
  }

  function scheduleClose() {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setOpen(false), 220);
  }

  useEffect(() => {
    if (!open) return;

    function onViewportChange() {
      updatePanelPosition();
    }

    window.addEventListener("resize", onViewportChange);
    window.addEventListener("scroll", onViewportChange, true);
    return () => {
      window.removeEventListener("resize", onViewportChange);
      window.removeEventListener("scroll", onViewportChange, true);
    };
  }, [open]);

  const panel = (
    <AnimatePresence>
      {open ? (
        <motion.div
          key="countries-mega-menu"
          style={panelStyle}
          initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={shouldReduceMotion ? undefined : { opacity: 0, y: 8 }}
          transition={{ duration: 0.22, ease: easeSoft }}
          onMouseEnter={openMenu}
          onMouseLeave={scheduleClose}
          className="pointer-events-auto"
        >
          <div className="overflow-hidden rounded-[1.85rem] border border-[#d4af37]/30 bg-[linear-gradient(160deg,#03161d_0%,#052833_48%,#041f29_100%)] shadow-[0_36px_100px_rgba(0,0,0,0.55)] backdrop-blur-xl">
            <div className="h-px w-full bg-[linear-gradient(90deg,transparent,#f5dfa1,transparent)]" />

            <div className="grid lg:grid-cols-[220px_minmax(0,1fr)_280px]">
              <div className="border-b border-white/10 bg-black/20 p-3.5 lg:border-b-0 lg:border-r lg:border-white/10">
                <p className="px-2.5 pb-2 text-[10px] font-semibold uppercase tracking-[0.24em] text-[#f5dfa1]/90">
                  7 Continents
                </p>
                <div className="space-y-1">
                  {CONTINENT_ORDER.map((id) => {
                    const active = id === activeContinent;
                    const meta = CONTINENT_META[id];
                    return (
                      <button
                        key={id}
                        type="button"
                        onMouseEnter={() => setActiveContinent(id)}
                        onFocus={() => setActiveContinent(id)}
                        className={`group flex w-full items-start gap-3 rounded-2xl px-3 py-2.5 text-left transition duration-200 ${
                          active
                            ? "bg-[#d4af37] text-[#073646] shadow-[0_12px_28px_rgba(212,175,55,0.28)]"
                            : "text-slate-200 hover:bg-white/8 hover:text-white"
                        }`}
                      >
                        <span
                          className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl ${
                            active
                              ? "bg-[#073646]/15 text-[#073646]"
                              : "bg-white/8 text-[#d4af37]"
                          }`}
                        >
                          <Globe2 className="h-4 w-4" strokeWidth={2} />
                        </span>
                        <span className="min-w-0">
                          <span className="flex items-center justify-between gap-2">
                            <span className="block text-[13px] font-semibold leading-snug">
                              {meta.label}
                            </span>
                            <span
                              className={`shrink-0 text-[10px] font-semibold ${
                                active ? "text-[#073646]/70" : "text-slate-500"
                              }`}
                            >
                              {continentCounts[id]}
                            </span>
                          </span>
                          <span
                            className={`mt-0.5 block line-clamp-2 text-[11px] leading-4 ${
                              active ? "text-[#073646]/70" : "text-slate-400"
                            }`}
                          >
                            {meta.blurb}
                          </span>
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex max-h-[min(78vh,720px)] flex-col overflow-y-auto p-4 sm:p-5">
                <div className="mb-4 flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <MapPinned className="h-4 w-4 text-[#d4af37]" />
                      <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#d4af37]">
                        {activeMeta.label}
                      </p>
                    </div>
                    <p className="mt-1.5 max-w-xl text-sm leading-6 text-slate-300">
                      {activeMeta.blurb}
                      {activeCountries.length
                        ? ` · ${activeCountries.length} countries`
                        : ""}
                    </p>
                  </div>
                  <Link
                    href={countriesHrefForContinent(activeContinent)}
                    className="shrink-0 rounded-full border border-white/15 px-3 py-1.5 text-xs font-semibold text-white transition hover:border-[#d4af37]/5 hover:text-[#f5dfa1]"
                  >
                    View all
                  </Link>
                </div>

                <div className="relative mb-4 h-[320px] overflow-hidden rounded-[1.35rem] border border-[#d4af37]/4 bg-[#082a36] shadow-[0_20px_50px_rgba(0,0,0,0.35)] sm:h-[380px] lg:h-[400px]">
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

                {previewCountries.length ? (
                  <div className="space-y-3">
                    <div className="grid gap-2 sm:grid-cols-2">
                      <AnimatePresence mode="wait">
                        {previewCountries.map((country, index) => {
                          const isFeatured =
                            featuredCountry?.slug === country.slug;
                          return (
                            <motion.div
                              key={`${activeContinent}-${country.slug}`}
                              initial={
                                shouldReduceMotion ? false : { opacity: 0, y: 8 }
                              }
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: index * 0.03, duration: 0.2 }}
                            >
                              <Link
                                href={`/countries/${country.slug}`}
                                onMouseEnter={() => setFeaturedSlug(country.slug)}
                                onFocus={() => setFeaturedSlug(country.slug)}
                                className={`group flex h-full items-center gap-3 overflow-hidden rounded-2xl border px-3 py-2.5 transition duration-200 ${
                                  isFeatured
                                    ? "border-[#d4af37]/55 bg-white/10 shadow-[0_12px_30px_rgba(0,0,0,0.25)]"
                                    : "border-white/10 bg-white/[0.035] hover:border-[#d4af37]/35 hover:bg-white/[0.07]"
                                }`}
                              >
                                <FlagBadge
                                  src={country.flagImage}
                                  alt={`${country.name} flag`}
                                  size="md"
                                />
                                <div className="min-w-0 flex-1">
                                  <p className="truncate text-sm font-semibold text-white transition group-hover:text-[#f5dfa1]">
                                    {country.name}
                                  </p>
                                  <p className="truncate text-[11px] text-slate-400">
                                    {country.capital} · {country.subregion}
                                  </p>
                                </div>
                              </Link>
                            </motion.div>
                          );
                        })}
                      </AnimatePresence>
                    </div>

                    <Link
                      href={countriesHrefForContinent(activeContinent)}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#d4af37]/45 bg-[#d4af37]/12 px-4 py-2.5 text-sm font-semibold text-[#f5dfa1] transition hover:bg-[#d4af37] hover:text-[#073646]"
                    >
                      {hasMoreCountries
                        ? `View all ${activeCountries.length} in ${activeMeta.label}`
                        : `View all countries`}
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                ) : (
                  <div className="flex items-center justify-center rounded-2xl border border-dashed border-white/15 bg-white/[0.03] px-6 py-10 text-center">
                    <p className="max-w-sm text-sm leading-6 text-slate-300">
                      {activeMeta.label} has no residential visa destinations in
                      our directory. Explore other continents for consultancy
                      pathways.
                    </p>
                  </div>
                )}

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
                  <p className="text-xs text-slate-400">
                    Official world map · classic 7 continents.
                  </p>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 rounded-full bg-[#d4af37] px-4 py-2 text-sm font-semibold text-[#073646] transition hover:bg-white"
                  >
                    Free consultation
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>

              <div className="border-t border-white/10 p-4 lg:border-l lg:border-t-0 lg:border-white/10 lg:p-5">
                <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#f5dfa1]/90">
                  Continent focus
                </p>
                <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
                <div className="relative overflow-hidden rounded-[1.35rem] border border-white/12">
                  <div className="relative aspect-[5/3]">
                    <SafeImage
                      key={activeContinent}
                      src={activeMeta.mapImage}
                      alt={`${activeMeta.label} region`}
                      fill
                      sizes="280px"
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#03161d] via-[#03161d]/35 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-3.5">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#d4af37]">
                        {activeMeta.label}
                      </p>
                      <p className="mt-1 text-sm text-slate-200">
                        {activeCountries.length
                          ? `${activeCountries.length} destinations ready`
                          : "No residential destinations"}
                      </p>
                    </div>
                  </div>
                </div>

                {featuredCountry ? (
                  <Link
                    href={`/countries/${featuredCountry.slug}`}
                    className="group block overflow-hidden rounded-[1.35rem] border border-white/12 bg-black/25"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <SafeImage
                        key={featuredCountry.slug}
                        src={featuredCountry.image}
                        alt={featuredCountry.name}
                        fill
                        sizes="280px"
                        className="object-cover transition duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#03161d] via-[#03161d]/45 to-transparent" />
                      <div className="absolute left-3 top-3">
                        <FlagBadge
                          src={featuredCountry.flagImage}
                          alt=""
                          size="sm"
                          className="shadow-lg ring-1 ring-white/30"
                        />
                      </div>
                      <div className="absolute inset-x-0 bottom-0 p-4">
                        <p className="font-heading text-xl leading-tight text-white">
                          {featuredCountry.name}
                        </p>
                        <p className="mt-1 text-xs text-slate-300">
                          Capital · {featuredCountry.capital}
                        </p>
                        <span className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-[#f5dfa1]">
                          Open country
                          <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                        </span>
                      </div>
                    </div>
                  </Link>
                ) : null}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );

  return (
    <div
      ref={rootRef}
      className="relative"
      onMouseEnter={openMenu}
      onMouseLeave={scheduleClose}
    >
      <Link
        href="/countries"
        className={`inline-flex items-center gap-1 rounded-full px-3 py-1.5 transition hover:bg-white/8 hover:text-[#d4af37] ${
          open ? "bg-white/8 text-[#d4af37]" : ""
        }`}
        aria-expanded={open}
        aria-haspopup="true"
        onFocus={openMenu}
        onClick={(event) => {
          if (window.matchMedia("(hover: none)").matches) {
            event.preventDefault();
            if (open) scheduleClose();
            else openMenu();
          }
        }}
      >
        Countries
        <ChevronDown
          className={`h-4 w-4 transition duration-300 ${open ? "rotate-180" : ""}`}
        />
      </Link>

      {mounted ? createPortal(panel, document.body) : null}
    </div>
  );
}
