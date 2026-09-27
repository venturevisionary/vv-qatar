"use client";

import { useMemo, useState } from "react";
import { Check, ChevronsUpDown, Globe2, Search, X } from "lucide-react";

import { FlagBadge } from "@/components/shared/flag-badge";

export type AdminCountryOption = {
  value: string;
  label: string;
  flagImage?: string;
  region?: string;
};

type AdminCountryPickerFieldProps = {
  label?: string;
  required?: boolean;
  value: string;
  onChange: (countryId: string) => void;
  options: AdminCountryOption[];
  placeholder?: string;
};

export function AdminCountryPickerField({
  label = "Country",
  required,
  value,
  onChange,
  options,
  placeholder = "Search and select a country…",
}: AdminCountryPickerFieldProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");

  const selected = useMemo(
    () => options.find((item) => item.value === value) ?? null,
    [options, value]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return options.slice(0, 80);
    return options
      .filter(
        (item) =>
          item.label.toLowerCase().includes(q) ||
          (item.region ?? "").toLowerCase().includes(q)
      )
      .slice(0, 80);
  }, [options, query]);

  function choose(id: string) {
    onChange(id);
    setOpen(false);
    setQuery("");
  }

  return (
    <div className="relative sm:col-span-2">
      <span className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#087d8c]">
        {label}
        {required ? " *" : ""}
      </span>
      <p className="mb-3 text-xs leading-5 text-slate-500">
        Link this story to a destination — it will appear on that country&apos;s
        detail page and on the matching services galleries.
      </p>

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className={`flex w-full items-center gap-3 rounded-2xl border px-3.5 py-3 text-left transition ${
          open
            ? "border-[#d4af37] bg-white shadow-[0_12px_36px_rgba(7,54,70,0.1)]"
            : "border-[#073646]/12 bg-[#f7fbfc] hover:border-[#d4af37]/55 hover:bg-white"
        }`}
      >
        {selected ? (
          <>
            <FlagBadge
              src={
                selected.flagImage ||
                "https://flagcdn.com/w80/un.png"
              }
              alt=""
              size="md"
            />
            <span className="min-w-0 flex-1">
              <span className="block truncate text-sm font-semibold text-[#073646]">
                {selected.label}
              </span>
              {selected.region ? (
                <span className="mt-0.5 block truncate text-[11px] uppercase tracking-[0.14em] text-slate-500">
                  {selected.region}
                </span>
              ) : null}
            </span>
          </>
        ) : (
          <>
            <span className="flex h-8 w-12 items-center justify-center rounded-md border border-dashed border-[#073646]/2 bg-white text-[#087d8c]">
              <Globe2 className="h-4 w-4" />
            </span>
            <span className="flex-1 text-sm text-slate-500">{placeholder}</span>
          </>
        )}
        <ChevronsUpDown className="h-4 w-4 shrink-0 text-slate-400" />
      </button>

      {open ? (
        <div className="absolute z-40 mt-2 w-full overflow-hidden rounded-2xl border border-[#073646]/12 bg-white shadow-[0_24px_60px_rgba(7,54,70,0.18)]">
          <div className="flex items-center gap-2 border-b border-[#073646]/8 px-3 py-2.5">
            <Search className="h-4 w-4 text-[#087d8c]" />
            <input
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Type country name…"
              className="w-full bg-transparent text-sm text-[#073646] outline-none placeholder:text-slate-400"
            />
            {query || value ? (
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  if (value) onChange("");
                }}
                className="rounded-full p-1 text-slate-400 hover:bg-[#edf4f6] hover:text-[#073646]"
                aria-label="Clear"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            ) : null}
          </div>

          <div className="max-h-64 overflow-y-auto p-1.5">
            {filtered.length === 0 ? (
              <p className="px-3 py-6 text-center text-sm text-slate-500">
                No countries match “{query}”.
              </p>
            ) : (
              filtered.map((item) => {
                const active = item.value === value;
                return (
                  <button
                    key={item.value}
                    type="button"
                    onClick={() => choose(item.value)}
                    className={`flex w-full items-center gap-3 rounded-xl px-2.5 py-2 text-left transition ${
                      active
                        ? "bg-[#073646] text-white"
                        : "hover:bg-[#edf4f6]"
                    }`}
                  >
                    <FlagBadge
                      src={
                        item.flagImage || "https://flagcdn.com/w80/un.png"
                      }
                      alt=""
                      size="sm"
                      className={active ? "ring-1 ring-white/40" : ""}
                    />
                    <span className="min-w-0 flex-1">
                      <span
                        className={`block truncate text-sm font-semibold ${
                          active ? "text-white" : "text-[#073646]"
                        }`}
                      >
                        {item.label}
                      </span>
                      {item.region ? (
                        <span
                          className={`mt-0.5 block truncate text-[10px] uppercase tracking-[0.12em] ${
                            active ? "text-[#f5dfa1]/80" : "text-slate-500"
                          }`}
                        >
                          {item.region}
                        </span>
                      ) : null}
                    </span>
                    {active ? (
                      <Check className="h-4 w-4 shrink-0 text-[#d4af37]" />
                    ) : null}
                  </button>
                );
              })
            )}
          </div>
        </div>
      ) : null}

      {/* Close on outside click via transparent overlay when open */}
      {open ? (
        <button
          type="button"
          aria-label="Close country list"
          className="fixed inset-0 z-30 cursor-default bg-transparent"
          onClick={() => setOpen(false)}
        />
      ) : null}
    </div>
  );
}
