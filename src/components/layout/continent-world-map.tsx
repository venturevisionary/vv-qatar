"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useId, useMemo } from "react";

import {
  CONTINENT_CAMERA,
  CONTINENT_META,
  CONTINENT_ORDER,
  OFFICIAL_WORLD_MAP,
  projectLatLng,
  type ContinentId,
} from "@/lib/continents";
import type { DirectoryCountry } from "@/lib/countries";
import { easeSoft } from "@/lib/motion";

export type { ContinentId };
export {
  CONTINENT_META,
  CONTINENT_ORDER,
  OFFICIAL_WORLD_MAP,
  countByContinent,
  getContinentId,
  getCountriesForContinent,
} from "@/lib/continents";

export type MapMarkerCountry = Pick<
  DirectoryCountry,
  "slug" | "name" | "latlng" | "flagImage"
>;

type ContinentWorldMapProps = {
  active: ContinentId;
  onSelect?: (continent: ContinentId) => void;
  /** Hover-select for mega menus only — page maps should stay click-only. */
  selectOnHover?: boolean;
  markers?: MapMarkerCountry[];
  ambientMarkers?: MapMarkerCountry[];
  highlightedSlug?: string | null;
  onMarkerHover?: (slug: string | null) => void;
  className?: string;
  /** Prefer eager load when map is inside sheets / overlays */
  priority?: boolean;
};

const MAP_W = 950;
const MAP_H = 620;

const continentHotspots: Record<
  ContinentId,
  { d: string; labelX: number; labelY: number }
> = {
  "North America": {
    d: "M70 55 L210 40 L285 70 L300 145 L275 210 L250 255 L220 280 L175 295 L120 270 L85 220 L60 160 L55 100 Z M175 295 L230 310 L255 360 L240 400 L205 395 L175 350 Z",
    labelX: 165,
    labelY: 160,
  },
  "South America": {
    d: "M220 320 L275 310 L310 350 L320 420 L305 480 L270 530 L235 545 L210 510 L200 450 L195 380 Z",
    labelX: 255,
    labelY: 430,
  },
  Europe: {
    d: "M430 70 L520 55 L555 85 L560 130 L545 175 L520 200 L485 210 L450 195 L425 160 L420 110 Z M470 200 L500 210 L510 245 L490 255 L465 235 Z",
    labelX: 485,
    labelY: 125,
  },
  Africa: {
    d: "M445 215 L530 200 L575 240 L585 310 L570 390 L540 450 L500 475 L455 460 L430 400 L420 320 L425 250 Z",
    labelX: 500,
    labelY: 340,
  },
  Asia: {
    d: "M555 55 L720 45 L820 70 L870 120 L880 190 L850 250 L800 280 L740 270 L690 240 L640 220 L600 200 L575 160 L560 110 Z M690 250 L760 265 L800 310 L790 360 L740 370 L700 340 L680 290 Z",
    labelX: 720,
    labelY: 160,
  },
  Oceania: {
    d: "M760 350 L850 340 L895 370 L900 420 L870 460 L810 470 L765 445 L745 400 Z M820 475 L860 480 L875 510 L850 525 L815 510 Z",
    labelX: 820,
    labelY: 410,
  },
  Antarctica: {
    d: "M80 530 L870 530 L890 565 L850 595 L480 605 L120 590 L70 560 Z",
    labelX: 475,
    labelY: 565,
  },
};

function hasCoords(item: MapMarkerCountry) {
  return (
    Array.isArray(item.latlng) &&
    Number.isFinite(item.latlng[0]) &&
    Number.isFinite(item.latlng[1]) &&
    (item.latlng[0] !== 0 || item.latlng[1] !== 0)
  );
}

export function ContinentWorldMap({
  active,
  onSelect,
  selectOnHover = false,
  markers = [],
  ambientMarkers = [],
  highlightedSlug = null,
  onMarkerHover,
  className = "",
  priority = false,
}: ContinentWorldMapProps) {
  const shouldReduceMotion = useReducedMotion();
  const reactId = useId().replace(/:/g, "");
  const fillId = `continentActiveFill-${reactId}`;
  const glowId = `continentGlow-${reactId}`;
  const camera = CONTINENT_CAMERA[active];
  const meta = CONTINENT_META[active];

  const pinPoints = useMemo(
    () =>
      markers.filter(hasCoords).map((item) => ({
        ...item,
        ...projectLatLng(item.latlng[0], item.latlng[1], MAP_W, MAP_H),
      })),
    [markers]
  );

  const ambientPoints = useMemo(
    () =>
      ambientMarkers
        .filter(hasCoords)
        .slice(0, 40)
        .map((item) => ({
          ...item,
          ...projectLatLng(item.latlng[0], item.latlng[1], MAP_W, MAP_H),
        })),
    [ambientMarkers]
  );

  return (
    <div
      className={`relative isolate overflow-hidden bg-[#082a36] ${className}`}
      role="img"
      aria-label={`Official world map focusing on ${meta.label}`}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(245,223,161,0.08),transparent_58%)]"
      />

      <motion.div
        className="absolute inset-0 origin-center will-change-transform"
        animate={shouldReduceMotion ? { scale: 1 } : { scale: camera.scale }}
        transition={{ type: "spring", stiffness: 130, damping: 26, mass: 0.9 }}
        style={{ transformOrigin: `${camera.x}% ${camera.y}%` }}
      >
        {/* Explicit size — avoids Next/Image fill collapsing in overlay sheets */}
        <div className="absolute inset-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={OFFICIAL_WORLD_MAP}
            alt=""
            width={1280}
            height={836}
            decoding="async"
            fetchPriority={priority ? "high" : "auto"}
            className="pointer-events-none absolute inset-0 h-full w-full object-contain object-center select-none"
            draggable={false}
          />

          <svg
            viewBox={`0 0 ${MAP_W} ${MAP_H}`}
            className="absolute inset-0 h-full w-full"
            preserveAspectRatio="xMidYMid meet"
          >
            <defs>
              <linearGradient id={fillId} x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#f5dfa1" stopOpacity="0.28" />
                <stop offset="100%" stopColor="#d4af37" stopOpacity="0.14" />
              </linearGradient>
              <filter id={glowId} x="-18%" y="-18%" width="136%" height="136%">
                <feGaussianBlur stdDeviation="4" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {CONTINENT_ORDER.map((id) => {
              const hotspot = continentHotspots[id];
              const isActive = id === active;
              return (
                <motion.path
                  key={id}
                  d={hotspot.d}
                  initial={false}
                  animate={{
                    fill: isActive ? `url(#${fillId})` : "rgba(0,0,0,0)",
                    stroke: isActive
                      ? "rgba(212,175,55,0.9)"
                      : "rgba(255,255,255,0)",
                    strokeWidth: isActive ? 2.4 : 0,
                  }}
                  transition={{ duration: 0.35, ease: easeSoft }}
                  filter={
                    isActive && !shouldReduceMotion ? `url(#${glowId})` : undefined
                  }
                  className={onSelect ? "cursor-pointer" : undefined}
                  onClick={() => onSelect?.(id)}
                  onMouseEnter={
                    selectOnHover ? () => onSelect?.(id) : undefined
                  }
                />
              );
            })}

            {ambientPoints.map((point) => (
              <circle
                key={`ambient-${point.slug}`}
                cx={point.x}
                cy={point.y}
                r={2}
                fill="rgba(245,223,161,0.45)"
              />
            ))}
          </svg>

          <div className="pointer-events-none absolute inset-0">
            <AnimatePresence mode="popLayout">
              {pinPoints.map((point, index) => {
                const isHot = highlightedSlug === point.slug;
                const left = `${(point.x / MAP_W) * 100}%`;
                const top = `${(point.y / MAP_H) * 100}%`;

                return (
                  <motion.div
                    key={point.slug}
                    className="pointer-events-auto absolute z-10"
                    style={{ left, top }}
                    initial={
                      shouldReduceMotion
                        ? false
                        : { opacity: 0, scale: 0.65, y: 6 }
                    }
                    animate={{ opacity: 1, scale: isHot ? 1.1 : 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.7 }}
                    transition={{
                      delay: shouldReduceMotion ? 0 : 0.05 + index * 0.04,
                      duration: 0.32,
                      ease: easeSoft,
                    }}
                  >
                    <Link
                      href={`/countries/${point.slug}`}
                      onMouseEnter={() => onMarkerHover?.(point.slug)}
                      onFocus={() => onMarkerHover?.(point.slug)}
                      onClick={() => onMarkerHover?.(point.slug)}
                      onMouseLeave={() => onMarkerHover?.(null)}
                      aria-label={point.name}
                      className="group relative -translate-x-1/2 -translate-y-[calc(100%-4px)] block"
                    >
                      <span
                        className={`relative flex flex-col items-center drop-shadow-[0_8px_16px_rgba(0,0,0,0.45)] transition duration-200 ${
                          isHot ? "scale-105" : "group-hover:scale-105"
                        }`}
                      >
                        <span
                          className={`relative overflow-hidden rounded-[0.35rem] border-2 bg-white shadow-md ${
                            isHot
                              ? "border-[#f5dfa1] ring-2 ring-[#d4af37]/5"
                              : "border-[#d4af37]"
                          }`}
                          style={{
                            width: isHot ? 40 : 32,
                            height: isHot ? 26 : 21,
                          }}
                        >
                          <Image
                            src={point.flagImage}
                            alt=""
                            fill
                            sizes="40px"
                            className="object-cover"
                            unoptimized
                          />
                        </span>
                        <span
                          aria-hidden
                          className={`mt-[-1px] h-0 w-0 border-l-[5px] border-r-[5px] border-t-[7px] border-l-transparent border-r-transparent ${
                            isHot ? "border-t-[#f5dfa1]" : "border-t-[#d4af37]"
                          }`}
                        />
                      </span>

                      {isHot ? (
                        <span className="absolute left-1/2 top-[calc(100%+4px)] z-20 -translate-x-1/2 whitespace-nowrap rounded-full border border-[#d4af37]/5 bg-[#03161d]/92 px-2.5 py-1 text-[10px] font-semibold text-[#f5dfa1] shadow-lg backdrop-blur-sm">
                          {point.name}
                        </span>
                      ) : null}
                    </Link>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        </div>
      </motion.div>

      <div className="pointer-events-none absolute inset-x-0 top-0 z-[1] h-12 bg-gradient-to-b from-[#03161d]/35 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-14 bg-gradient-to-t from-[#03161d]/4 to-transparent" />

      <div className="absolute left-3 top-3 z-20 flex items-center gap-2 rounded-full border border-[#d4af37]/45 bg-[#03161d]/78 px-3 py-1.5 backdrop-blur-md">
        <span className="h-1.5 w-1.5 rounded-full bg-[#d4af37]" />
        <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#f5dfa1]">
          {meta.label}
        </p>
      </div>

      {pinPoints.length ? (
        <div className="absolute bottom-3 right-3 z-20 rounded-full border border-white/15 bg-[#03161d]/78 px-3 py-1.5 text-[10px] font-semibold text-slate-200 backdrop-blur-md">
          Official map · {pinPoints.length} pinned
        </div>
      ) : (
        <div className="absolute bottom-3 right-3 z-20 rounded-full border border-white/15 bg-[#03161d]/78 px-3 py-1.5 text-[10px] font-semibold text-slate-200 backdrop-blur-md">
          Official world map
        </div>
      )}
    </div>
  );
}
