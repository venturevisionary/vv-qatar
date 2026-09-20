"use client";

import { useMemo, useState, type WheelEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ChevronLeft,
  ChevronRight,
  Globe2,
  MapPinned,
  Search,
} from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

import {
  ContinentWorldMap,
  type ContinentId as MapContinentId,
} from "@/components/layout/continent-world-map";
import { CountryImageCard } from "@/components/shared/country-image-card";
import {
  CONTINENT_META,
  CONTINENT_ORDER,
  getContinentId,
  paramToContinent,
  type ContinentId,
} from "@/lib/continents";
import type { DirectoryCountry } from "@/lib/countries";
import type { EmbassyDirectoryItem } from "@/lib/content";
import { easeSoft } from "@/lib/motion";

const COUNTRY_PAGE_SIZE = 12;
const EMBASSY_PAGE_SIZE = 20;

type CountryDirectoryProps = {
  countries: Array<DirectoryCountry | EmbassyDirectoryItem>;
  mode: "countries" | "embassies";
  initialContinent?: string | null;
};

type PaginationBarProps = {
  totalPages: number;
  safePage: number;
  onPageChange: (page: number) => void;
};

function DirectoryPaginationBar({
  totalPages,
  safePage,
  onPageChange,
}: PaginationBarProps) {
  if (totalPages <= 1) return null;

  return (
    <div className="flex flex-col items-center justify-between gap-4 rounded-full border border-[#073646]/10 bg-white px-4 py-3 sm:flex-row">
      <button
        type="button"
        disabled={safePage <= 1}
        onClick={() => onPageChange(Math.max(1, safePage - 1))}
        className="flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold text-[#073646] disabled:opacity-40"
      >
        <ChevronLeft className="h-4 w-4" />
        Previous
      </button>

      <div className="flex flex-wrap items-center justify-center gap-2">
        {Array.from({ length: Math.min(totalPages, 7) }, (_, index) => {
          let pageNumber = index + 1;
          if (totalPages > 7) {
            if (safePage <= 4) {
              pageNumber = index + 1;
            } else if (safePage >= totalPages - 3) {
              pageNumber = totalPages - 6 + index;
            } else {
              pageNumber = safePage - 3 + index;
            }
          }

          return (
            <button
              key={pageNumber}
              type="button"
              onClick={() => onPageChange(pageNumber)}
              className={`flex h-10 w-10 items-center justify-center rounded-full text-sm font-semibold transition ${
                safePage === pageNumber
                  ? "bg-[#073646] text-white"
                  : "text-[#073646] hover:bg-[#c6cfd8]/40"
              }`}
            >
              {pageNumber}
            </button>
          );
        })}
      </div>

      <button
        type="button"
        disabled={safePage >= totalPages}
        onClick={() => onPageChange(Math.min(totalPages, safePage + 1))}
        className="flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold text-[#073646] disabled:opacity-40"
      >
        Next
        <ChevronRight className="h-4 w-4" />
      </button>
    </div>
  );
}

export function CountryDirectory({
  countries,
  mode,
  initialContinent = null,
}: CountryDirectoryProps) {
  const [query, setQuery] = useState("");
  const [region, setRegion] = useState("All");
  const [continent, setContinent] = useState<ContinentId | "All">(
    () => paramToContinent(initialContinent) ?? "All"
  );
  const [page, setPage] = useState(1);
  const shouldReduceMotion = useReducedMotion();
  const [featuredSlug, setFeaturedSlug] = useState<string | null>(null);

  const regions = useMemo(
    () => [
      "All",
      ...Array.from(new Set(countries.map((country) => country.region))).sort(),
    ],
    [countries]
  );

  function selectContinent(next: ContinentId | "All") {
    if (next === continent) return;
    setContinent(next);
    setPage(1);
    setFeaturedSlug(null);
    // Do NOT touch history/router here — Next.js intercepts replaceState and
    // soft-refetches /countries in a loop.
  }

  function onChipWheel(event: WheelEvent<HTMLDivElement>) {
    if (Math.abs(event.deltaY) <= Math.abs(event.deltaX)) return;
    event.preventDefault();
    window.scrollBy({ top: event.deltaY, left: 0, behavior: "auto" });
  }

  const filteredCountries = useMemo(() => {
    return countries.filter((country) => {
      const embassy = country as EmbassyDirectoryItem;
      const haystack = [
        country.name,
        country.capital,
        country.region,
        country.subregion,
        embassy.embassyAddress,
        embassy.embassyPhone,
        embassy.embassyEmail,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      const matchesQuery =
        query.trim() === "" || haystack.includes(query.toLowerCase());

      if (mode === "countries") {
        const countryContinent = getContinentId(country);
        const matchesContinent =
          continent === "All" || countryContinent === continent;
        return matchesQuery && matchesContinent;
      }

      const matchesRegion = region === "All" || country.region === region;
      return matchesQuery && matchesRegion;
    });
  }, [countries, query, region, continent, mode]);

  const pageSize = mode === "countries" ? COUNTRY_PAGE_SIZE : EMBASSY_PAGE_SIZE;
  const totalPages = Math.max(
    1,
    Math.ceil(filteredCountries.length / pageSize)
  );
  const safePage = Math.min(page, totalPages);
  const pageStart = (safePage - 1) * pageSize;
  const pageItems = filteredCountries.slice(pageStart, pageStart + pageSize);

  const activeLabel =
    continent === "All"
      ? "All countries"
      : CONTINENT_META[continent]?.label ?? continent;

  const mapContinent: ContinentId =
    continent === "All" ? "Asia" : continent;

  const directoryCountries = useMemo(
    () =>
      filteredCountries.filter(
        (country): country is DirectoryCountry => "latlng" in country
      ),
    [filteredCountries]
  );

  const mapPinCountries = useMemo(
    () => directoryCountries.slice(0, 14),
    [directoryCountries]
  );

  const mapAmbientCountries = useMemo(
    () => directoryCountries.slice(14, 60),
    [directoryCountries]
  );

  const resolvedFeaturedSlug =
    featuredSlug &&
    mapPinCountries.some((country) => country.slug === featuredSlug)
      ? featuredSlug
      : (mapPinCountries[0]?.slug ?? null);

  function goToPage(next: number) {
    setPage(next);
    document
      .getElementById("continent-countries")
      ?.scrollIntoView({
        behavior: shouldReduceMotion ? "auto" : "smooth",
        block: "start",
      });
  }

  const pagination = (
    <DirectoryPaginationBar
      totalPages={totalPages}
      safePage={safePage}
      onPageChange={goToPage}
    />
  );

  return (
    <div className="space-y-8">
      {/* Sticky continent chips — services-page style */}
      {mode === "countries" ? (
        <div className="sticky top-[calc(var(--site-header-height)+0.35rem)] z-30 -mx-4 border-b border-[#073646]/8 bg-[#edf4f6]/92 px-4 py-2.5 backdrop-blur-md sm:static sm:z-auto sm:mx-0 sm:border-0 sm:bg-transparent sm:px-0 sm:py-0 sm:backdrop-blur-none">
          <div
            className="flex gap-2 overflow-x-auto overscroll-x-contain pb-0.5 [-ms-overflow-style:none] [scrollbar-width:none] sm:flex-wrap sm:overflow-visible [&::-webkit-scrollbar]:hidden"
            onWheel={onChipWheel}
          >
            <button
              type="button"
              onClick={() => selectContinent("All")}
              className={`inline-flex shrink-0 items-center gap-2 rounded-full px-3.5 py-2 text-sm font-semibold whitespace-nowrap transition ${
                continent === "All"
                  ? "bg-[#d4af37] text-[#073646] shadow-[0_8px_22px_rgba(212,175,55,0.28)]"
                  : "border border-[#073646]/15 bg-white text-[#073646] hover:border-[#d4af37]"
              }`}
            >
              <Globe2 className="h-4 w-4" />
              All
            </button>
            {CONTINENT_ORDER.map((id) => {
              const active = continent === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => selectContinent(id)}
                  className={`inline-flex shrink-0 items-center gap-2 rounded-full px-3.5 py-2 text-sm font-semibold whitespace-nowrap transition ${
                    active
                      ? "bg-[#d4af37] text-[#073646] shadow-[0_8px_22px_rgba(212,175,55,0.28)]"
                      : "border border-[#073646]/15 bg-white text-[#073646] hover:border-[#d4af37]"
                  }`}
                >
                  {CONTINENT_META[id].label}
                </button>
              );
            })}
          </div>
        </div>
      ) : null}

      <div className="teal-card rounded-[2rem] p-5 sm:p-6">
        <div className="grid gap-4 lg:grid-cols-[1fr_auto]">
          <label className="flex items-center gap-3 rounded-2xl border border-[#073646]/10 bg-white px-4 py-3">
            <Search className="h-5 w-5 text-[#087d8c]" />
            <input
              value={query}
              onChange={(event) => {
                setQuery(event.target.value);
                setPage(1);
              }}
              placeholder={
                mode === "countries"
                  ? "Search any country, capital, or continent"
                  : "Search embassy by country, capital, or region"
              }
              className="w-full bg-transparent text-sm text-[#073646] outline-none placeholder:text-slate-400"
            />
          </label>

          {mode === "embassies" ? (
            <select
              value={region}
              onChange={(event) => {
                setRegion(event.target.value);
                setPage(1);
              }}
              className="rounded-2xl border border-[#073646]/10 bg-white px-4 py-3 text-sm text-[#073646] outline-none"
            >
              {regions.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          ) : (
            <button
              type="button"
              onClick={() => selectContinent("All")}
              className={`rounded-2xl border px-4 py-3 text-sm font-semibold transition ${
                continent === "All"
                  ? "border-[#d4af37] bg-[#073646] text-white"
                  : "border-[#073646]/10 bg-white text-[#073646] hover:border-[#d4af37]"
              }`}
            >
              Show all countries
            </button>
          )}
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-3 text-sm text-slate-600">
          <span className="rounded-full bg-[#073646] px-4 py-2 font-semibold text-white">
            {filteredCountries.length}{" "}
            {mode === "embassies" ? "embassies" : "countries"}
          </span>
          <span>
            {mode === "countries" ? (
              <>
                Showing <strong className="text-[#073646]">{activeLabel}</strong>
                {" — "}
                {pageItems.length} of {filteredCountries.length} on this page
              </>
            ) : (
              <>
                Showing {pageItems.length} of {filteredCountries.length} results
                {" — Hukoomi directory listings with contact details"}
              </>
            )}
          </span>
        </div>
      </div>

      {mode === "countries" ? (
        <AnimatePresence mode="wait">
          <motion.div
            key={mapContinent}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0, y: -10 }}
            transition={{ duration: 0.35, ease: easeSoft }}
            className="relative h-[200px] overflow-hidden rounded-[1.35rem] border border-[#d4af37]/25 bg-[#082a36] shadow-[0_20px_50px_rgba(7,54,70,0.18)] sm:h-[260px] sm:rounded-[1.75rem]"
          >
            <ContinentWorldMap
              active={mapContinent as MapContinentId}
              onSelect={(id) => selectContinent(id)}
              markers={mapPinCountries}
              ambientMarkers={mapAmbientCountries}
              highlightedSlug={resolvedFeaturedSlug}
              onMarkerHover={setFeaturedSlug}
              priority
              className="h-full w-full"
            />
          </motion.div>
        </AnimatePresence>
      ) : null}

      {mode === "countries" ? (
        <section
          id="continent-countries"
          className="scroll-mt-28 space-y-6"
        >
          <div className="max-w-3xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#087d8c] sm:text-sm sm:tracking-[0.24em]">
              {activeLabel}
            </p>
            <h2 className="mt-2 text-2xl font-semibold text-[#073646] sm:text-4xl">
              {continent === "All"
                ? "Every destination in our directory"
                : `All ${CONTINENT_META[continent].label} destinations`}
            </h2>
            <p className="mt-3 leading-7 text-slate-600 sm:leading-8">
              {continent === "All"
                ? "Browse the full gallery, or pick a continent above to focus the map and list."
                : CONTINENT_META[continent].blurb}
            </p>
          </div>

          {filteredCountries.length ? (
            <>
              <div className="grid gap-4 sm:gap-5 md:grid-cols-2 xl:grid-cols-3">
                {pageItems.map((country, index) => (
                  <motion.div
                    key={country.slug}
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: shouldReduceMotion
                        ? 0
                        : Math.min(index * 0.03, 0.24),
                      duration: 0.35,
                      ease: easeSoft,
                    }}
                  >
                    <CountryImageCard
                      name={country.name}
                      image={country.image}
                      subtitle={country.imageLabel}
                      href={`/countries/${country.slug}`}
                      heightClass="h-56 sm:h-64"
                    />
                  </motion.div>
                ))}
              </div>
              {pagination}
            </>
          ) : (
            <div className="rounded-[1.5rem] border border-dashed border-[#073646]/15 bg-white px-6 py-12 text-center">
              <p className="text-lg font-semibold text-[#073646]">
                No matches found
              </p>
              <p className="mt-2 text-sm text-slate-600">
                Try another search, or switch back to all countries.
              </p>
              {continent !== "All" ? (
                <button
                  type="button"
                  onClick={() => selectContinent("All")}
                  className="mt-5 rounded-full bg-[#073646] px-5 py-2.5 text-sm font-semibold text-white"
                >
                  Show all countries
                </button>
              ) : null}
            </div>
          )}
        </section>
      ) : (
        <>
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {pageItems.map((country) => {
              const embassy = country as EmbassyDirectoryItem;
              return (
                <Link
                  key={country.slug}
                  href={`/embassies/${country.slug}`}
                  className="group visa-card-3d teal-card block rounded-[2rem] p-6"
                >
                  <div className="relative z-10 flex items-start justify-between gap-4">
                    <div className="icon-orb relative flex h-14 w-14 items-center justify-center overflow-hidden rounded-2xl border border-white/60 bg-white/80 backdrop-blur">
                      <Image
                        src={country.flagImage}
                        alt={`${country.name} flag`}
                        fill
                        sizes="56px"
                        className="object-cover"
                      />
                    </div>
                    <span className="rounded-full border border-[#d4af37]/35 bg-white/70 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#073646]">
                      {country.region}
                    </span>
                  </div>

                  <div className="relative z-10 mt-6 space-y-3">
                    <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#087d8c]">
                      Embassy of {country.name}
                    </p>
                    <h2 className="text-3xl font-semibold leading-tight text-[#073646]">
                      {country.name}
                    </h2>
                    {embassy.embassyAddress ? (
                      <p className="text-sm leading-7 text-slate-600">
                        {embassy.embassyAddress}
                      </p>
                    ) : (
                      <p className="text-sm leading-7 text-slate-600">
                        Capital:{" "}
                        <span className="font-semibold text-[#087d8c]">
                          {country.capital}
                        </span>
                      </p>
                    )}
                    {embassy.embassyPhone ? (
                      <p className="text-sm font-semibold text-[#073646]">
                        {embassy.embassyPhone}
                      </p>
                    ) : null}
                  </div>

                  <div className="relative z-10 mt-6 flex items-center justify-between">
                    <span className="text-sm font-semibold text-[#087d8c] transition group-hover:text-[#073646]">
                      Open embassy details
                    </span>
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#073646] text-white transition group-hover:bg-[#087d8c]">
                      <MapPinned className="h-5 w-5" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>

          {filteredCountries.length === 0 ? (
            <div className="rounded-[1.5rem] border border-dashed border-[#073646]/15 bg-white px-6 py-12 text-center">
              <p className="text-lg font-semibold text-[#073646]">
                No matches found
              </p>
              <p className="mt-2 text-sm text-slate-600">
                Try another search, or switch region.
              </p>
            </div>
          ) : null}

          {pagination}
        </>
      )}
    </div>
  );
}
