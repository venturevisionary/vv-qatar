"use client";

import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ChevronDown, Globe2 } from "lucide-react";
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
import { useIsClient } from "@/lib/use-is-client";

type CountriesNavMenuProps = {
  /** Optional curated list for featured preview; full directory uses allCountries. */
  countries?: DirectoryCountry[];
};

export function CountriesNavMenu({ countries }: CountriesNavMenuProps) {
  const [open, setOpen] = useState(false);
  const mounted = useIsClient();
  const [activeContinent, setActiveContinent] = useState<ContinentId>("Asia");
  const [featuredSlug, setFeaturedSlug] = useState<string | null>(null);
  const [panelStyle, setPanelStyle] = useState<CSSProperties>({});
  const rootRef = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const continentCounts = useMemo(() => countByContinent(allCountries), []);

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

  const featuredCountry =
    activeCountries.find((country) => country.slug === featuredSlug) ??
    activeCountries[0] ??
    null;

  const activeMeta = CONTINENT_META[activeContinent];

  useEffect(() => {
    return () => {
      if (closeTimer.current) clearTimeout(closeTimer.current);
    };
  }, []);

  function selectContinent(id: ContinentId) {
    setActiveContinent(id);
    setFeaturedSlug(null);
  }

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
          transition={{ duration: 0.2, ease: easeSoft }}
          onMouseEnter={openMenu}
          onMouseLeave={scheduleClose}
          className="pointer-events-auto"
        >
          <div className="overflow-hidden rounded-[1.85rem] border border-[#d4af37]/30 bg-[linear-gradient(160deg,#03161d_0%,#052833_48%,#041f29_100%)] shadow-[0_36px_100px_rgba(0,0,0,0.55)] backdrop-blur-xl">
            <div className="h-px w-full bg-[linear-gradient(90deg,transparent,#f5dfa1,transparent)]" />

            <div className="grid lg:grid-cols-[240px_minmax(0,1fr)_280px]">
              {/* Continents — same role as Services categories */}
              <div className="border-b border-white/10 bg-black/20 p-3.5 lg:border-b-0 lg:border-r lg:border-white/10">
                <p className="px-2.5 pb-2 text-[10px] font-semibold uppercase tracking-[0.24em] text-[#f5dfa1]/90">
                  Continents
                </p>
                <div className="space-y-1">
                  {CONTINENT_ORDER.map((id) => {
                    const active = id === activeContinent;
                    const meta = CONTINENT_META[id];
                    return (
                      <button
                        key={id}
                        type="button"
                        onMouseEnter={() => selectContinent(id)}
                        onFocus={() => selectContinent(id)}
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

              {/* Map on top + polished scrollable country cards */}
              <div className="flex max-h-[min(78vh,700px)] flex-col p-4 sm:p-5">
                <div className="mb-3 flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <Globe2 className="h-4 w-4 text-[#d4af37]" />
                      <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#d4af37]">
                        {activeMeta.label}
                      </p>
                    </div>
                    <p className="mt-1.5 max-w-xl text-sm leading-6 text-slate-300">
                      {activeMeta.blurb}
                      {activeCountries.length
                        ? ` · ${activeCountries.length} destinations`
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

                <div
                  key={`map-${activeContinent}`}
                  className="relative mb-3 h-[200px] w-full shrink-0 overflow-hidden rounded-[1.35rem] border border-[#d4af37]/45 bg-[#082a36] shadow-[0_20px_50px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(245,223,161,0.12)] sm:h-[230px] lg:h-[250px]"
                >
                  <ContinentWorldMap
                    active={activeContinent}
                    onSelect={selectContinent}
                    markers={activeCountries.slice(0, 14)}
                    ambientMarkers={activeCountries.slice(14, 60)}
                    highlightedSlug={featuredCountry?.slug ?? null}
                    onMarkerHover={setFeaturedSlug}
                    priority
                    className="h-full w-full"
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-[#03161d]/55 to-transparent" />
                  <p className="pointer-events-none absolute bottom-2.5 left-3 rounded-full border border-white/15 bg-black/40 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#f5dfa1] backdrop-blur-md">
                    {activeMeta.label} map
                  </p>
                </div>

                {activeCountries.length ? (
                  <div
                    key={`list-${activeContinent}`}
                    className="grid min-h-0 flex-1 content-start gap-2.5 overflow-y-auto overscroll-contain pr-1 sm:grid-cols-2"
                  >
                    {activeCountries.map((country, index) => {
                      const isFeatured = featuredCountry?.slug === country.slug;
                      return (
                        <motion.div
                          key={country.slug}
                          initial={
                            shouldReduceMotion ? false : { opacity: 0, y: 10 }
                          }
                          animate={{ opacity: 1, y: 0 }}
                          transition={{
                            delay: Math.min(index * 0.025, 0.35),
                            duration: 0.22,
                            ease: easeSoft,
                          }}
                        >
                          <Link
                            href={`/countries/${country.slug}`}
                            onMouseEnter={() => setFeaturedSlug(country.slug)}
                            onFocus={() => setFeaturedSlug(country.slug)}
                            className={`group relative flex h-full gap-3 overflow-hidden rounded-[1.2rem] border p-2 transition duration-300 ${
                              isFeatured
                                ? "border-[#d4af37]/60 bg-[linear-gradient(135deg,rgba(212,175,55,0.16),rgba(255,255,255,0.06))] shadow-[0_14px_36px_rgba(0,0,0,0.3)]"
                                : "border-white/10 bg-white/[0.04] hover:border-[#d4af37]/4 hover:bg-white/[0.08]"
                            }`}
                          >
                            <div className="relative h-[5.1rem] w-[5.6rem] shrink-0 overflow-hidden rounded-[0.95rem] sm:h-[5.4rem] sm:w-[6rem]">
                              <SafeImage
                                src={country.image}
                                alt={country.name}
                                fill
                                sizes="96px"
                                className="object-cover transition duration-700 group-hover:scale-110"
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-[#03161d]/7 via-[#03161d]/15 to-transparent" />
                              <div className="absolute bottom-1.5 left-1.5">
                                <FlagBadge
                                  src={country.flagImage}
                                  alt=""
                                  size="sm"
                                  className="shadow-md ring-1 ring-white/35"
                                />
                              </div>
                              <span className="absolute right-1.5 top-1.5 rounded-md bg-[#03161d]/7 px-1.5 py-0.5 text-[9px] font-semibold tracking-wide text-[#f5dfa1] backdrop-blur-sm">
                                {String(index + 1).padStart(2, "0")}
                              </span>
                            </div>
                            <div className="flex min-w-0 flex-1 flex-col justify-center py-0.5 pr-1">
                              <p className="line-clamp-2 text-[13px] font-semibold leading-snug text-white transition group-hover:text-[#f5dfa1]">
                                {country.name}
                              </p>
                              <p className="mt-1 line-clamp-1 text-[11px] leading-4 text-slate-400">
                                {country.capital}
                              </p>
                              <p className="mt-0.5 line-clamp-1 text-[10px] uppercase tracking-[0.12em] text-slate-500">
                                {country.subregion}
                              </p>
                              <span className="mt-2 inline-flex items-center gap-1 text-[11px] font-semibold text-[#d4af37] opacity-0 transition group-hover:opacity-100">
                                Open
                                <ArrowRight className="h-3 w-3 transition group-hover:translate-x-0.5" />
                              </span>
                            </div>
                          </Link>
                        </motion.div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="flex min-h-0 flex-1 items-center justify-center rounded-2xl border border-dashed border-white/15 bg-white/[0.03] px-6 py-10 text-center">
                    <p className="max-w-sm text-sm leading-6 text-slate-300">
                      {activeMeta.label} has no residential visa destinations in
                      our directory. Explore other continents for consultancy
                      pathways.
                    </p>
                  </div>
                )}

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
                  <p className="text-xs text-slate-400">
                    Official world map · browse by continent.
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

              {/* Featured country — same slot as Featured service */}
              <div className="hidden border-t border-white/10 p-4 lg:block lg:border-l lg:border-t-0 lg:border-white/10 lg:p-5">
                <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#f5dfa1]/90">
                  Featured country
                </p>
                {featuredCountry ? (
                  <Link
                    href={`/countries/${featuredCountry.slug}`}
                    className="group mt-3 block overflow-hidden rounded-[1.35rem] border border-white/12 bg-black/25"
                  >
                    <div className="relative aspect-[4/5] overflow-hidden">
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
                        <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#d4af37]">
                          {activeMeta.label}
                        </p>
                        <p className="mt-2 font-heading text-xl leading-tight text-white">
                          {featuredCountry.name}
                        </p>
                        <p className="mt-2 line-clamp-3 text-xs leading-5 text-slate-300">
                          Capital · {featuredCountry.capital}. Explore visa
                          pathways and residency options for{" "}
                          {featuredCountry.name}.
                        </p>
                        <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#f5dfa1]">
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
        prefetch={false}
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
