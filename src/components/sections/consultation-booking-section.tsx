import Link from "next/link";
import {
  ArrowUpRight,
  BadgeCheck,
  CalendarCheck2,
  MessageCircle,
} from "lucide-react";

import { CalBookingEmbed } from "@/components/shared/cal-booking-embed";
import { Reveal } from "@/components/shared/reveal";
import type { CalComBooking } from "@/lib/env";

type ConsultationBookingSectionProps = {
  booking: CalComBooking | null;
  whatsappNumber: string;
};

const highlights = [
  {
    title: "Case review",
    text: "Destination, purpose, and document readiness checked with you.",
  },
  {
    title: "Clear next steps",
    text: "A practical pathway outline — not vague promises.",
  },
  {
    title: "Qatar-based team",
    text: "Speak with advisors who understand local requirements.",
  },
];

export function ConsultationBookingSection({
  booking,
  whatsappNumber,
}: ConsultationBookingSectionProps) {
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    "Hello, I want to book a free visa consultation."
  )}`;

  return (
    <section className="relative overflow-hidden rounded-[1.75rem] border border-[#073646]/12 bg-[linear-gradient(155deg,#03161c_0%,#05232c_48%,#041820_100%)] p-5 text-white shadow-[0_28px_70px_rgba(7,54,70,0.16)] sm:rounded-[2rem] sm:p-8 lg:p-10">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_12%_0%,rgba(212,175,55,0.14),transparent_34%),radial-gradient(circle_at_92%_18%,rgba(8,125,140,0.16),transparent_28%)]"
      />
      <div aria-hidden className="mesh-overlay pointer-events-none absolute inset-0 opacity-[0.06]" />

      <div className="relative grid gap-8 lg:grid-cols-[0.92fr_1.08fr] lg:items-start lg:gap-10">
        <Reveal className="space-y-6">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-[#d4af37]/30 bg-[#d4af37]/10 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#f5dfa1]">
              <CalendarCheck2 className="h-3.5 w-3.5" />
              Free consultation
            </p>
            <h2 className="font-heading mt-4 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-[2.6rem]">
              Speak with a visa advisor — on your schedule.
            </h2>
            <p className="mt-4 max-w-md text-sm leading-7 text-slate-300 sm:text-[15px]">
              Reserve a short online session. We will review your goals and outline the
              most suitable next steps for your visa journey from Qatar.
            </p>
          </div>

          <ul className="space-y-3">
            {highlights.map((item) => (
              <li
                key={item.title}
                className="flex gap-3 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3.5"
              >
                <BadgeCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#d4af37]" />
                <div>
                  <p className="text-sm font-semibold text-white">{item.title}</p>
                  <p className="mt-1 text-sm leading-6 text-slate-400">{item.text}</p>
                </div>
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={whatsappLink}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5 py-3 text-sm font-semibold text-white transition hover:border-[#d4af37]/55 hover:text-[#f5dfa1]"
            >
              <MessageCircle className="h-4 w-4 text-[#d4af37]" />
              Prefer WhatsApp
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <p className="text-xs text-slate-500">Usually replies within business hours</p>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          {booking ? (
            <CalBookingEmbed
              calLink={booking.calLink}
              bookingUrl={booking.bookingUrl}
              title="Choose a consultation slot"
              subtitle="Pick a time that works for you. Confirmation details will follow after booking."
            />
          ) : (
            <div className="rounded-[1.5rem] border border-dashed border-[#d4af37]/35 bg-white/[0.03] p-6 sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#f5dfa1]">
                Booking calendar
              </p>
              <h3 className="font-heading mt-3 text-2xl font-semibold text-white">
                Calendar link not configured yet
              </h3>
              <p className="mt-3 text-sm leading-7 text-slate-300">
                Add your live event URL to{" "}
                <code className="rounded bg-black/30 px-1.5 py-0.5 text-[#f5dfa1]">
                  CAL_COM_BOOKING_URL
                </code>{" "}
                in <code className="rounded bg-black/30 px-1.5 py-0.5">.env</code>, then
                restart the server.
              </p>
              <Link
                href={whatsappLink}
                className="mt-6 inline-flex rounded-full bg-[#d4af37] px-5 py-3 text-sm font-semibold text-[#073646] transition hover:bg-white"
              >
                Book via WhatsApp instead
              </Link>
            </div>
          )}
        </Reveal>
      </div>
    </section>
  );
}
