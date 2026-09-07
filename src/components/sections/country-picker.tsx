"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown, Search } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";

export type CountryPickerOption = {
  name: string;
  slug: string;
  code?: string;
  flagImage?: string;
};

function CountryFlag({
  dest,
  size = "md",
}: {
  dest?: Pick<CountryPickerOption, "name" | "code" | "flagImage"> | null;
  size?: "sm" | "md" | "lg";
}) {
  const dim = size === "sm" ? "h-5 w-7" : size === "lg" ? "h-8 w-11" : "h-6 w-9";
  const src =
    dest?.flagImage ||
    (dest?.code && dest.code.length === 2
      ? `https://flagcdn.com/w80/${dest.code.toLowerCase()}.png`
      : "https://flagcdn.com/w80/un.png");

  return (
    <span
      className={`relative inline-flex shrink-0 overflow-hidden rounded-md border border-black/5 bg-[#edf4f6] shadow-sm ${dim}`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={dest?.name ? `${dest.name} flag` : "Flag"}
        className="h-full w-full object-cover"
        loading="lazy"
      />
    </span>
  );
}

export function CountryFlagBadge({
  dest,
  size = "md",
}: {
  dest?: CountryPickerOption | null;
  size?: "sm" | "md" | "lg";
}) {
  return <CountryFlag dest={dest} size={size} />;
}

/**
 * Single expanding panel — search + list stay inside one card (no floating gap).
 */
export function CountryPicker({
  label,
  value,
  onChange,
  destinations,
  placeholder = "Select country",
}: {
  label: string;
  value: string;
  onChange: (name: string) => void;
  destinations: CountryPickerOption[];
  placeholder?: string;
}) {
  const shouldReduceMotion = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const rootRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const selected = destinations.find((d) => d.name === value);
  const featured = destinations.slice(0, 8);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return destinations;
    return destinations.filter(
      (d) =>
        d.name.toLowerCase().includes(q) ||
        d.code?.toLowerCase().includes(q) ||
        d.slug.toLowerCase().includes(q)
    );
  }, [destinations, query]);

  useEffect(() => {
    function onDoc(e: MouseEvent) {
      if (!rootRef.current?.contains(e.target as Node)) {
        setOpen(false);
        setQuery("");
      }
    }
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, []);

  useEffect(() => {
    if (!open) return;
    const t = window.setTimeout(() => inputRef.current?.focus(), 30);
    return () => window.clearTimeout(t);
  }, [open]);

  function pick(name: string) {
    onChange(name);
    setOpen(false);
    setQuery("");
  }

  return (
    <div ref={rootRef} className="relative z-30">
      <div className="mb-2 flex flex-wrap items-end justify-between gap-2">
        <span className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#087d8c]">
          {label}
        </span>
        {!selected ? (
          <span className="rounded-full bg-[#d4af37]/15 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#8a6d12]">
            Tap to select
          </span>
        ) : (
          <span className="rounded-full bg-[#087d8c]/12 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#087d8c]">
            Selected
          </span>
        )}
      </div>

      <div
        className={`overflow-hidden rounded-[1.35rem] border-2 bg-white transition-all duration-300 ${
          open
            ? "border-[#d4af37] shadow-[0_28px_70px_rgba(7,54,70,0.16)]"
            : selected
              ? "border-[#087d8c]/35 shadow-[0_10px_28px_rgba(7,54,70,0.05)] hover:border-[#087d8c]/55"
              : "border-dashed border-[#d4af37]/70 bg-[linear-gradient(180deg,#fffdf7,#ffffff)] shadow-[0_12px_32px_rgba(212,175,55,0.12)] hover:border-[#d4af37] hover:shadow-[0_16px_40px_rgba(212,175,55,0.18)]"
        }`}
      >
        {!open ? (
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="flex w-full items-center justify-between gap-3 px-4 py-4 text-left"
          >
            <span className="flex min-w-0 items-center gap-3">
              {selected ? (
                <CountryFlag dest={selected} size="lg" />
              ) : (
                <span className="flex h-10 w-12 items-center justify-center rounded-lg border border-dashed border-[#d4af37]/60 bg-[#fff8e8] text-[10px] font-semibold tracking-wide text-[#8a6d12]">
                  FLAG
                </span>
              )}
              <span className="min-w-0">
                <span
                  className={`block truncate text-sm font-semibold sm:text-base ${
                    selected ? "text-[#073646]" : "text-[#073646]/70"
                  }`}
                >
                  {selected?.name || placeholder}
                </span>
                <span className="mt-0.5 block text-[11px] text-slate-500">
                  {selected?.code
                    ? `Passport country · ${selected.code}`
                    : "Open list — search & scroll all countries"}
                </span>
              </span>
            </span>
            <span
              className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-white shadow-sm ${
                selected ? "bg-[#087d8c]" : "bg-[#073646]"
              }`}
            >
              <ChevronDown className="h-4 w-4" />
            </span>
          </button>
        ) : (
          <div>
            <div className="flex items-center gap-3 border-b border-[#073646]/8 bg-[linear-gradient(180deg,#ffffff,#f7fbfc)] px-4 py-3.5">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#073646] text-white">
                <Search className="h-4 w-4" />
              </span>
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Type country name…"
                className="w-full bg-transparent text-sm font-medium text-[#073646] outline-none placeholder:font-normal placeholder:text-slate-400"
              />
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  setQuery("");
                }}
                className="shrink-0 rounded-full bg-[#073646]/6 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#073646] hover:bg-[#073646]/10"
              >
                Done
              </button>
            </div>

            {!query.trim() && featured.length > 0 ? (
              <div className="border-b border-[#073646]/8 px-4 py-3">
                <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-400">
                  Popular picks
                </p>
                <div className="flex gap-2 overflow-x-auto pb-1">
                  {featured.map((dest) => (
                    <button
                      key={`popular-${dest.slug}`}
                      type="button"
                      onClick={() => pick(dest.name)}
                      className={`inline-flex shrink-0 items-center gap-2 rounded-full border px-2.5 py-1.5 text-xs font-semibold transition ${
                        value === dest.name
                          ? "border-[#d4af37] bg-[#073646] text-white"
                          : "border-[#073646]/10 bg-[#f7fbfc] text-[#073646] hover:border-[#087d8c]/40"
                      }`}
                    >
                      <CountryFlag dest={dest} size="sm" />
                      {dest.name}
                    </button>
                  ))}
                </div>
              </div>
            ) : null}

            <AnimatePresence initial={false}>
              <motion.div
                key={query}
                initial={shouldReduceMotion ? false : { opacity: 0.5 }}
                animate={{ opacity: 1 }}
                className="max-h-[260px] overflow-y-auto overscroll-contain p-2"
              >
                {filtered.length === 0 ? (
                  <p className="px-3 py-10 text-center text-sm text-slate-500">
                    No match for “{query.trim()}”
                  </p>
                ) : (
                  filtered.map((dest) => {
                    const active = value === dest.name;
                    return (
                      <button
                        key={dest.slug}
                        type="button"
                        onClick={() => pick(dest.name)}
                        className={`mb-1 flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left transition last:mb-0 ${
                          active
                            ? "bg-[#073646] text-white shadow-[0_12px_28px_rgba(7,54,70,0.22)]"
                            : "text-[#073646] hover:bg-[#edf4f6]"
                        }`}
                      >
                        <CountryFlag dest={dest} />
                        <span className="min-w-0 flex-1 truncate text-sm font-semibold">
                          {dest.name}
                        </span>
                        {active ? (
                          <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#f5dfa1]">
                            Selected
                          </span>
                        ) : dest.code ? (
                          <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-400">
                            {dest.code}
                          </span>
                        ) : null}
                      </button>
                    );
                  })
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        )}
      </div>
    </div>
  );
}
