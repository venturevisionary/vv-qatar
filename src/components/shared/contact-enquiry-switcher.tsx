"use client";

import { BriefcaseBusiness, Check, Plane } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useState } from "react";

import { BusinessIntakeForm } from "@/components/shared/business-intake-form";
import { QuickIntakeForm } from "@/components/shared/quick-intake-form";

type Track = "visa" | "business";

const TRACKS: Array<{
  id: Track;
  label: string;
  short: string;
  description: string;
  icon: typeof Plane;
}> = [
  {
    id: "visa",
    label: "Visa Consultancy",
    short: "Visa",
    description: "Study, visit, work & migration",
    icon: Plane,
  },
  {
    id: "business",
    label: "Business Consultancy",
    short: "Business",
    description: "Company setup, PRO, HR & IP",
    icon: BriefcaseBusiness,
  },
];

export function ContactEnquirySwitcher() {
  const [track, setTrack] = useState<Track>("visa");
  const shouldReduceMotion = useReducedMotion();
  const active = TRACKS.find((item) => item.id === track) ?? TRACKS[0];

  return (
    <section className="overflow-hidden rounded-[1.35rem] border border-[#073646]/10 bg-white shadow-[0_18px_48px_rgba(7,54,70,0.07)] sm:rounded-[1.75rem]">
      <div className="border-b border-[#073646]/8 bg-[linear-gradient(160deg,#f4fafb_0%,#ffffff_55%,#fff9ef_100%)] px-4 py-4 sm:px-7 sm:py-7">
        <div className="flex items-end justify-between gap-3">
          <div className="min-w-0">
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#087d8c] sm:text-[11px] sm:tracking-[0.22em]">
              Choose your service
            </p>
            <h2 className="font-heading mt-1 text-[1.35rem] leading-tight text-[#073646] sm:mt-2 sm:text-3xl">
              Visa or Business?
            </h2>
            <p className="mt-1 hidden text-sm text-slate-600 sm:mt-2 sm:block sm:max-w-lg">
              Select one track — only that form opens, so your enquiry reaches
              the right team.
            </p>
          </div>
          <p className="shrink-0 rounded-full bg-[#073646] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#f5dfa1] sm:hidden">
            {active.short}
          </p>
        </div>

        {/* Mobile: compact segmented control */}
        <div
          className="mt-3 grid grid-cols-2 gap-1 rounded-2xl bg-[#073646]/[0.06] p-1 sm:hidden"
          role="tablist"
          aria-label="Choose consultancy type"
        >
          {TRACKS.map((item) => {
            const selected = track === item.id;
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setTrack(item.id)}
                className={`flex items-center justify-center gap-2 rounded-[0.95rem] px-2 py-3 text-sm font-semibold transition ${
                  selected
                    ? item.id === "visa"
                      ? "bg-[#073646] text-white shadow-md"
                      : "bg-[#d4af37] text-[#073646] shadow-md"
                    : "text-[#073646]/70"
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                {item.short}
                {selected ? <Check className="h-3.5 w-3.5 shrink-0 opacity-90" /> : null}
              </button>
            );
          })}
        </div>

        {/* Desktop / tablet: clearer cards */}
        <div
          className="mt-5 hidden gap-3 sm:grid sm:grid-cols-2"
          role="tablist"
          aria-label="Choose consultancy type"
        >
          {TRACKS.map((item) => {
            const selected = track === item.id;
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setTrack(item.id)}
                className={`flex items-start gap-3 rounded-[1.2rem] border px-4 py-4 text-left transition ${
                  selected
                    ? item.id === "visa"
                      ? "border-[#073646] bg-[#073646] text-white shadow-[0_14px_36px_rgba(7,54,70,0.22)]"
                      : "border-[#d4af37] bg-[#073646] text-white shadow-[0_14px_36px_rgba(7,54,70,0.22)]"
                    : "border-[#073646]/12 bg-white text-[#073646] hover:border-[#d4af37]/55"
                }`}
              >
                <span
                  className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full ${
                    selected
                      ? item.id === "visa"
                        ? "bg-[#087d8c] text-white"
                        : "bg-[#d4af37] text-[#073646]"
                      : "bg-[#edf4f6] text-[#087d8c]"
                  }`}
                >
                  <Icon className="h-5 w-5" />
                </span>
                <span className="min-w-0">
                  <span className="flex items-center gap-2 font-heading text-xl leading-none">
                    {item.label}
                    {selected ? (
                      <Check className="h-4 w-4 shrink-0 text-[#f5dfa1]" />
                    ) : null}
                  </span>
                  <span
                    className={`mt-1.5 block text-sm leading-5 ${
                      selected ? "text-slate-200" : "text-slate-500"
                    }`}
                  >
                    {item.description}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="px-4 py-4 sm:px-7 sm:py-7">
        <div className="mb-3 flex items-center justify-between gap-2 sm:mb-4">
          <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#087d8c] sm:text-[11px] sm:tracking-[0.2em]">
            {track === "visa" ? "Visa enquiry form" : "Business enquiry form"}
          </p>
          <p
            className={`rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] ${
              track === "visa"
                ? "bg-[#087d8c]/12 text-[#087d8c]"
                : "bg-[#d4af37]/20 text-[#8a6a12]"
            }`}
          >
            {track === "visa" ? "Visa track" : "Business track"}
          </p>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={track}
            role="tabpanel"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          >
            {track === "visa" ? (
              <div className="rounded-[1.15rem] border border-[#087d8c]/18 bg-[#f7fbfc]/80 p-3.5 sm:rounded-[1.35rem] sm:border-[#087d8c]/20 sm:bg-[linear-gradient(180deg,#f7fbfc_0%,#ffffff_40%)] sm:p-7">
                <p className="mb-3 hidden rounded-2xl border border-[#087d8c]/15 bg-[#087d8c]/8 px-4 py-3 text-sm text-[#073646] sm:mb-5 sm:block">
                  <span className="font-semibold text-[#087d8c]">Visa track · </span>
                  Saved in admin as a <strong>Visa Consultancy</strong> lead.
                </p>
                <QuickIntakeForm
                  sourcePage="/contact"
                  interest="General visa consultation"
                  subject="[VISA] Contact enquiry — Visa Consultancy"
                  title="Tell us about your visa need"
                  description="Study, visit, work, family, or migration — pick your pathway below."
                  submitLabel="Send visa enquiry"
                  footnote="Our visa consultants will reply with clear next steps."
                  showLegalNote
                  variant="card"
                  showFieldLabels
                  showInterestPicker
                />
              </div>
            ) : (
              <div className="rounded-[1.15rem] border border-[#d4af37]/35 bg-[#fffaf0]/70 p-3.5 sm:rounded-[1.35rem] sm:bg-[linear-gradient(180deg,#fffaf0_0%,#ffffff_45%)] sm:p-7">
                <p className="mb-3 hidden rounded-2xl border border-[#d4af37]/30 bg-[#d4af37]/12 px-4 py-3 text-sm text-[#073646] sm:mb-5 sm:block">
                  <span className="font-semibold text-[#8a6a12]">Business track · </span>
                  Saved in admin as a <strong>Business Consultancy</strong> lead.
                </p>
                <BusinessIntakeForm
                  sourcePage="/contact"
                  serviceSlug="business-consultancy"
                  serviceTitle="Business Consultancy"
                  title="Tell us about your business need"
                  description="Company formation, licensing, PRO, HR, or IP support."
                  submitLabel="Send business enquiry"
                  showFieldLabels
                  hideServiceField
                />
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
