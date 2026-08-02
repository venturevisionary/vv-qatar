"use client";

import Image from "next/image";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { useState } from "react";

import type { DirectoryCountry } from "@/lib/countries";

type CountriesNavMenuProps = {
  countries: DirectoryCountry[];
};

export function CountriesNavMenu({ countries }: CountriesNavMenuProps) {
  const [open, setOpen] = useState(false);

  return (
    <div
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <Link
        href="/countries"
        className="inline-flex items-center gap-1 rounded-full px-3 py-1.5 transition hover:bg-white/8 hover:text-[#d4af37]"
      >
        Countries
        <ChevronDown className="h-4 w-4" />
      </Link>

      {open ? (
        <div className="absolute left-0 top-full z-50 w-[min(92vw,720px)] pt-3">
          <div className="rounded-[1.5rem] border border-white/10 bg-[#073646] p-5 shadow-2xl">
            <div className="mb-4 flex items-center justify-between gap-4">
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[#d4af37]">
                Popular destinations
              </p>
              <Link
                href="/countries"
                className="text-sm font-semibold text-white hover:text-[#d4af37]"
              >
                View all countries
              </Link>
            </div>

            <div className="grid max-h-[420px] gap-2 overflow-y-auto sm:grid-cols-2">
              {countries.map((country) => (
                <Link
                  key={country.slug}
                  href={`/countries/${country.slug}`}
                  className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-3 py-3 transition hover:border-[#d4af37]/40 hover:bg-white/10"
                >
                  <div className="relative h-8 w-8 overflow-hidden rounded-full border border-white/10">
                    <Image
                      src={country.flagImage}
                      alt={`${country.name} flag`}
                      fill
                      sizes="32px"
                      className="object-cover"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="truncate font-semibold text-white">{country.name}</p>
                    <p className="truncate text-xs text-slate-300">{country.imageLabel}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
