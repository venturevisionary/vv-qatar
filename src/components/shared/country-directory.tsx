"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { MapPinned, Search } from "lucide-react";

import type { DirectoryCountry } from "@/lib/countries";

type CountryDirectoryProps = {
  countries: DirectoryCountry[];
  mode: "countries" | "embassies";
};

export function CountryDirectory({
  countries,
  mode,
}: CountryDirectoryProps) {
  const [query, setQuery] = useState("");
  const [region, setRegion] = useState("All");

  const regions = useMemo(
    () => ["All", ...Array.from(new Set(countries.map((country) => country.region))).sort()],
    [countries]
  );

  const filteredCountries = useMemo(() => {
    return countries.filter((country) => {
      const matchesQuery =
        query.trim() === "" ||
        country.name.toLowerCase().includes(query.toLowerCase()) ||
        country.capital.toLowerCase().includes(query.toLowerCase()) ||
        country.region.toLowerCase().includes(query.toLowerCase());

      const matchesRegion = region === "All" || country.region === region;

      return matchesQuery && matchesRegion;
    });
  }, [countries, query, region]);

  return (
    <div className="space-y-8">
      <div className="teal-card rounded-[2rem] p-6">
        <div className="grid gap-4 lg:grid-cols-[1fr_220px]">
          <label className="flex items-center gap-3 rounded-2xl border border-[#073646]/10 bg-white px-4 py-3">
            <Search className="h-5 w-5 text-[#087d8c]" />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={
                mode === "countries"
                  ? "Search any country, capital, or region"
                  : "Search embassy by country, capital, or region"
              }
              className="w-full bg-transparent text-sm text-[#073646] outline-none placeholder:text-slate-400"
            />
          </label>

          <select
            value={region}
            onChange={(event) => setRegion(event.target.value)}
            className="rounded-2xl border border-[#073646]/10 bg-white px-4 py-3 text-sm text-[#073646] outline-none"
          >
            {regions.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-3 text-sm text-slate-600">
          <span className="rounded-full bg-[#073646] px-4 py-2 font-semibold text-white">
            {filteredCountries.length} results
          </span>
          <span>
            {mode === "countries"
              ? "Full world country directory for visa landing pages"
              : "Country-wise embassy discovery layout for future embassy records"}
          </span>
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {filteredCountries.map((country, index) => (
          <div
            key={`${mode}-${country.code}-${country.slug}`}
            className="group visa-card-3d teal-card rounded-[2rem] p-6"
            style={{ animationDelay: `${index * 20}ms` }}
          >
            <div className="relative z-10 flex items-start justify-between gap-4">
              <div className="icon-orb flex h-14 w-14 items-center justify-center rounded-2xl border border-white/60 bg-white/80 text-2xl backdrop-blur">
                <span aria-hidden>{country.flag}</span>
              </div>
              <span className="rounded-full border border-[#d4af37]/35 bg-white/70 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#073646]">
                {country.region}
              </span>
            </div>

            <div className="relative z-10 mt-6 space-y-3">
              <h2 className="text-3xl font-semibold leading-tight text-[#073646]">
                {country.name}
              </h2>
              <p className="text-sm leading-7 text-slate-600">
                Capital: <span className="font-semibold text-[#087d8c]">{country.capital}</span>
              </p>
              <p className="text-sm leading-7 text-slate-500">{country.subregion}</p>
            </div>

            <div className="relative z-10 mt-6 flex items-center justify-between">
              <span className="text-sm font-semibold text-[#087d8c]">
                {mode === "countries" ? "Open country details" : "Open embassy details"}
              </span>
              <Link
                href={mode === "countries" ? `/countries/${country.slug}` : `/embassies/${country.slug}`}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-[#073646] text-white transition hover:bg-[#087d8c]"
              >
                <MapPinned className="h-5 w-5" />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
