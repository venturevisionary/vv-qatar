"use client";

import { CalendarDays } from "lucide-react";

type CalBookingEmbedProps = {
  bookingUrl: string;
  title?: string;
  subtitle?: string;
};

export function CalBookingEmbed({
  bookingUrl,
  title = "Schedule a Free Consultation",
  subtitle = "Pick a time that works for you. Our visa experts will guide your next steps.",
}: CalBookingEmbedProps) {
  const embedUrl = `${bookingUrl}${bookingUrl.includes("?") ? "&" : "?"}embed=true&theme=dark`;

  return (
    <div
      className="overflow-hidden rounded-[2rem] border border-white/15 shadow-[0_22px_60px_rgba(0,0,0,0.38)]"
      style={{ backgroundColor: "rgba(18, 27, 29, 0.96)" }}
    >
      <div className="border-b border-white/10 px-6 py-5">
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#087d8c]/30 text-[#f5dfa1]">
            <CalendarDays className="h-5 w-5" />
          </span>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#f5dfa1]">
              Free Consultation
            </p>
            <h3 className="mt-1 text-xl font-semibold text-white">{title}</h3>
          </div>
        </div>
        <p className="mt-3 text-sm leading-6 text-slate-400">{subtitle}</p>
      </div>

      <iframe
        title="Book a free consultation with Venture Visionary"
        src={embedUrl}
        className="h-[520px] w-full border-0 bg-[#0b1416]"
        loading="lazy"
        allow="payment *"
      />

      <div className="border-t border-white/10 px-6 py-4 text-center">
        <a
          href={bookingUrl}
          target="_blank"
          rel="noreferrer"
          className="text-sm font-semibold text-[#f5dfa1] transition hover:text-[#d4af37]"
        >
          Open booking page in a new tab
        </a>
      </div>
    </div>
  );
}
