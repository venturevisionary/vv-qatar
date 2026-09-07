"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Check, ChevronDown, Search } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";

import {
  defaultPhoneCountry,
  findPhoneCountryByDial,
  formatFullPhone,
  isValidLocalPhone,
  phoneCountryCodes,
  type PhoneCountryCode,
} from "@/data/phone-country-codes";

type PhoneInputWithCountryCodeProps = {
  label?: string;
  value: string;
  onChange: (fullPhone: string) => void;
  defaultDialCode?: string;
  /** Tighter UI for popups / side panels */
  compact?: boolean;
};

function Flag({ country, size = "md" }: { country: PhoneCountryCode; size?: "sm" | "md" }) {
  const dim = size === "sm" ? "h-4 w-6" : "h-5 w-7";
  return (
    <span
      className={`relative inline-flex shrink-0 overflow-hidden rounded-[4px] border border-black/5 bg-[#edf4f6] ${dim}`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={country.flagImage}
        alt=""
        className="h-full w-full object-cover"
        loading="lazy"
      />
    </span>
  );
}

export function PhoneInputWithCountryCode({
  label = "WhatsApp / phone",
  value,
  onChange,
  defaultDialCode = "+974",
  compact = false,
}: PhoneInputWithCountryCodeProps) {
  const shouldReduceMotion = useReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);

  const initial = useMemo(() => {
    const match = phoneCountryCodes.find((c) => value.startsWith(c.dialCode));
    if (match) {
      return {
        country: match,
        local: value.slice(match.dialCode.length).replace(/\D/g, ""),
      };
    }
    return {
      country: findPhoneCountryByDial(defaultDialCode),
      local: value.replace(/\D/g, ""),
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps -- init once from props

  const [country, setCountry] = useState<PhoneCountryCode>(initial.country);
  const [local, setLocal] = useState(initial.local);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [touched, setTouched] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return phoneCountryCodes;
    return phoneCountryCodes.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.dialCode.includes(q) ||
        c.iso2.toLowerCase().includes(q)
    );
  }, [query]);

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
    const t = window.setTimeout(() => searchRef.current?.focus(), 40);
    return () => window.clearTimeout(t);
  }, [open]);

  function emit(nextCountry: PhoneCountryCode, nextLocal: string) {
    onChange(formatFullPhone(nextCountry.dialCode, nextLocal));
  }

  function pickCountry(next: PhoneCountryCode) {
    setCountry(next);
    setOpen(false);
    setQuery("");
    emit(next, local);
  }

  const valid = isValidLocalPhone(local);
  const showError = touched && local.length > 0 && !valid;

  const pad = compact ? "px-2.5 py-2.5" : "px-3 py-3.5";

  return (
    <div ref={rootRef} className="relative z-20 block">
      {!compact ? (
        <span className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#087d8c]">
          {label}
        </span>
      ) : null}

      <div
        className={`flex overflow-hidden rounded-xl border bg-[#f7fbfc] transition ${
          open
            ? "border-[#d4af37] shadow-[0_12px_32px_rgba(7,54,70,0.1)]"
            : showError
              ? "border-red-300"
              : "border-[#073646]/12 focus-within:border-[#d4af37]"
        }`}
      >
        <button
          type="button"
          aria-label="Select country code"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className={`flex shrink-0 items-center gap-1.5 border-r border-[#073646]/10 bg-white text-left transition hover:bg-[#edf4f6] ${pad}`}
        >
          <Flag country={country} size={compact ? "sm" : "md"} />
          <span className="text-sm font-semibold text-[#073646]">{country.dialCode}</span>
          <ChevronDown
            className={`h-3.5 w-3.5 text-[#087d8c] transition ${open ? "rotate-180" : ""}`}
          />
        </button>

        <input
          type="tel"
          inputMode="numeric"
          autoComplete="tel-national"
          value={local}
          onChange={(e) => {
            const next = e.target.value.replace(/[^\d\s-]/g, "").replace(/[^\d]/g, "");
            setLocal(next);
            setTouched(true);
            emit(country, next);
          }}
          onBlur={() => setTouched(true)}
          placeholder={compact ? "WhatsApp number" : "Phone number"}
          aria-label={label}
          className={`min-w-0 flex-1 bg-transparent text-sm text-[#073646] outline-none placeholder:text-slate-400 ${pad}`}
        />
      </div>

      {!compact ? (
        <p className="mt-1.5 text-[11px] text-slate-500">
          {country.name} · tap code to scroll & choose another country
        </p>
      ) : null}
      {showError ? (
        <p className="mt-1 text-[11px] font-medium text-red-600">
          Enter a valid phone number (6–15 digits).
        </p>
      ) : null}

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.18 }}
            className={`absolute left-0 right-0 z-40 overflow-hidden rounded-2xl border border-[#073646]/12 bg-white shadow-[0_24px_60px_rgba(7,54,70,0.18)] ${
              compact
                ? "bottom-[calc(100%+0.35rem)]"
                : "top-[calc(100%-0.25rem)]"
            }`}
          >
            <div className="flex items-center gap-2 border-b border-[#073646]/8 px-3 py-2.5">
              <Search className="h-4 w-4 shrink-0 text-[#087d8c]" />
              <input
                ref={searchRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search country or code…"
                className="w-full bg-transparent text-sm text-[#073646] outline-none placeholder:text-slate-400"
              />
            </div>

            <div
              className={`overflow-y-auto overscroll-contain p-1.5 ${
                compact ? "max-h-[180px]" : "max-h-[240px]"
              }`}
            >
              {filtered.length === 0 ? (
                <p className="px-3 py-8 text-center text-sm text-slate-500">No countries found</p>
              ) : (
                filtered.map((item) => {
                  const active = item.iso2 === country.iso2;
                  return (
                    <button
                      key={`${item.iso2}-${item.dialCode}`}
                      type="button"
                      onClick={() => pickCountry(item)}
                      className={`mb-0.5 flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition last:mb-0 ${
                        active
                          ? "bg-[#073646] text-white"
                          : "text-[#073646] hover:bg-[#edf4f6]"
                      }`}
                    >
                      <Flag country={item} size="sm" />
                      <span className="min-w-0 flex-1 truncate text-sm font-medium">
                        {item.name}
                      </span>
                      <span
                        className={`shrink-0 text-sm font-semibold ${
                          active ? "text-[#f5dfa1]" : "text-[#087d8c]"
                        }`}
                      >
                        {item.dialCode}
                      </span>
                      {active ? <Check className="h-4 w-4 shrink-0 text-[#d4af37]" /> : null}
                    </button>
                  );
                })
              )}
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

export { isValidLocalPhone, formatFullPhone, defaultPhoneCountry };
