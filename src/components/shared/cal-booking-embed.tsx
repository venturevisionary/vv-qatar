"use client";

import { useEffect } from "react";
import Image from "next/image";
import Cal, { getCalApi } from "@calcom/embed-react";
import {
  Clock3,
  ExternalLink,
  ShieldCheck,
  Video,
} from "lucide-react";

import { siteConfig } from "@/data/site";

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
  title = "Book your free consultation",
  subtitle = "Select a date and time. A Venture Visionary advisor will confirm your session.",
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
        // Hide Cal's default host/event panel — we show branded details instead.
        hideEventTypeDetails: true,
        layout: "month_view",
      });
    })();

    return () => {
      active = false;
    };
  }, []);

  return (
    <div
      className={`overflow-hidden border border-[#d4af37]/25 shadow-[0_28px_70px_rgba(0,0,0,0.42)] ${
        compact ? "rounded-[1.35rem]" : "rounded-[1.75rem]"
      }`}
      style={{
        background:
          "linear-gradient(165deg, rgba(8,22,28,0.98) 0%, rgba(4,18,24,0.99) 55%, rgba(2,12,16,1) 100%)",
      }}
    >
      <div
        className={`relative border-b border-white/10 ${
          compact ? "px-4 py-4 sm:px-5" : "px-5 py-5 sm:px-6"
        }`}
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_100%_0%,rgba(212,175,55,0.12),transparent_42%)]"
        />

        <div className="relative flex items-start gap-3">
          <span className="relative mt-0.5 h-11 w-11 shrink-0 overflow-hidden rounded-xl bg-white p-1 ring-1 ring-[#d4af37]/35 sm:h-12 sm:w-12">
            <Image
              src={siteConfig.brandLogo}
              alt=""
              fill
              sizes="48px"
              className="object-contain p-0.5"
            />
          </span>

          <div className="min-w-0 flex-1">
            <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#d4af37] sm:text-[11px]">
              Venture Visionary · Doha
            </p>
            <h3
              className={`mt-1 font-heading font-semibold leading-snug text-white ${
                compact ? "text-lg sm:text-xl" : "text-xl sm:text-2xl"
              }`}
            >
              {title}
            </h3>
            {!compact ? (
              <p className="mt-2 max-w-md text-sm leading-6 text-slate-400">{subtitle}</p>
            ) : null}
          </div>
        </div>

        <div
          className={`relative mt-4 flex flex-wrap gap-2 ${compact ? "mt-3" : ""}`}
        >
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] font-medium text-slate-200">
            <Clock3 className="h-3.5 w-3.5 text-[#d4af37]" />
            15 minutes
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] font-medium text-slate-200">
            <Video className="h-3.5 w-3.5 text-[#087d8c]" />
            Video call
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] font-medium text-slate-200">
            <ShieldCheck className="h-3.5 w-3.5 text-[#f5dfa1]" />
            No obligation
          </span>
        </div>
      </div>

      <div
        className={`w-full bg-[#020b0f] ${
          compact ? "h-[380px] sm:h-[400px]" : "h-[440px] sm:h-[560px]"
        }`}
      >
        <Cal
          namespace="vv-consult"
          calLink={calLink}
          style={{ width: "100%", height: "100%", overflow: "auto" }}
          config={{
            layout: "month_view",
            theme: "dark",
          }}
        />
      </div>

      <div
        className={`flex flex-wrap items-center justify-between gap-3 border-t border-white/10 ${
          compact ? "px-4 py-3.5" : "px-5 py-4 sm:px-6"
        }`}
      >
        <p className="text-[11px] text-slate-500">
          Times shown in your local timezone
        </p>
        <a
          href={bookingUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#f5dfa1] transition hover:text-[#d4af37]"
        >
          Open full booking page
          <ExternalLink className="h-3.5 w-3.5" />
        </a>
      </div>
    </div>
  );
}
