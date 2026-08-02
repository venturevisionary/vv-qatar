"use client";

import { useEffect } from "react";
import Cal, { getCalApi } from "@calcom/embed-react";
import { CalendarDays, ExternalLink, Sparkles } from "lucide-react";

type CalBookingEmbedProps = {
  calLink: string;
  bookingUrl: string;
  title?: string;
  subtitle?: string;
  compact?: boolean;
};

export function CalBookingEmbed({
  calLink,
  bookingUrl,
  title = "Schedule a Free Consultation",
  subtitle = "Pick a time that works for you. Our visa experts will guide your next steps.",
  compact = false,
}: CalBookingEmbedProps) {
  useEffect(() => {
    let active = true;

    (async () => {
      const cal = await getCalApi({ namespace: "vv-consult" });
      if (!active) return;

      cal("ui", {
        theme: "dark",
        cssVarsPerTheme: {
          light: {
            "cal-brand": "#087d8c",
          },
          dark: {
            "cal-brand": "#d4af37",
          },
        },
        hideEventTypeDetails: false,
        layout: "month_view",
      });
    })();

    return () => {
      active = false;
    };
  }, []);

  return (
    <div
      className={`overflow-hidden border border-white/15 shadow-[0_22px_60px_rgba(0,0,0,0.38)] ${
        compact ? "rounded-[1.5rem]" : "rounded-[2rem]"
      }`}
      style={{ backgroundColor: "rgba(18, 27, 29, 0.96)" }}
    >
      <div className={`border-b border-white/10 ${compact ? "px-5 py-4" : "px-6 py-5"}`}>
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#087d8c]/30 text-[#f5dfa1]">
              <CalendarDays className="h-5 w-5" />
            </span>
            <div>
              <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.22em] text-[#f5dfa1]">
                <Sparkles className="h-3.5 w-3.5" />
                Free Consultation
              </p>
              <h3 className="mt-1 text-lg font-semibold text-white sm:text-xl">{title}</h3>
            </div>
          </div>
        </div>
        <p className="mt-3 text-sm leading-6 text-slate-400">{subtitle}</p>
      </div>

      <div className={`w-full ${compact ? "h-[420px]" : "h-[480px] sm:h-[620px]"}`}>
        <Cal
          namespace="vv-consult"
          calLink={calLink}
          style={{ width: "100%", height: "100%", overflow: "scroll" }}
          config={{
            layout: "month_view",
            theme: "dark",
          }}
        />
      </div>

      <div className="border-t border-white/10 px-5 py-4 text-center sm:px-6">
        <a
          href={bookingUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#f5dfa1] transition hover:text-[#d4af37]"
        >
          Open booking page in a new tab
          <ExternalLink className="h-4 w-4" />
        </a>
      </div>
    </div>
  );
}
