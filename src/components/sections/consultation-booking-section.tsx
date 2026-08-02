import Link from "next/link";
import { ArrowUpRight, MessageCircle } from "lucide-react";

import { CalBookingEmbed } from "@/components/shared/cal-booking-embed";
import { Reveal } from "@/components/shared/reveal";
import type { CalComBooking } from "@/lib/env";

type ConsultationBookingSectionProps = {
  booking: CalComBooking | null;
  whatsappNumber: string;
};

export function ConsultationBookingSection({
  booking,
  whatsappNumber,
}: ConsultationBookingSectionProps) {
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    "Hello, I want to book a free visa consultation."
  )}`;

  return (
    <section className="relative overflow-hidden rounded-[1.75rem] border border-[#073646]/10 bg-[#041f29] p-5 text-white shadow-[0_24px_60px_rgba(7,54,70,0.12)] sm:rounded-[2rem] sm:p-8">
      <div className="mesh-overlay absolute inset-0 opacity-10" />
      <div className="absolute -right-16 top-0 h-48 w-48 rounded-full bg-[#d4af37]/15 blur-3xl" />

      <div className="relative grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <Reveal className="space-y-5">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#d4af37]">
            Book Online
          </p>
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Free consultation with a visa expert.
          </h2>
          <p className="max-w-md text-sm leading-7 text-slate-300 sm:text-base">
            Choose a time that fits your schedule. We will review your destination,
            documents, and the strongest pathway for your case.
          </p>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <p className="text-2xl font-semibold text-[#d4af37]">15 min</p>
              <p className="mt-1 text-sm text-slate-300">Typical response window</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <p className="text-2xl font-semibold text-[#d4af37]">1:1</p>
              <p className="mt-1 text-sm text-slate-300">Dedicated consultation</p>
            </div>
          </div>

          <a
            href={whatsappLink}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-3 text-sm font-semibold text-white hover:border-[#d4af37] hover:text-[#f5dfa1]"
          >
            <MessageCircle className="h-4 w-4 text-[#d4af37]" />
            Prefer WhatsApp? Chat now
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </Reveal>

        <Reveal delay={0.08}>
          {booking ? (
            <CalBookingEmbed
              calLink={booking.calLink}
              bookingUrl={booking.bookingUrl}
              compact
            />
          ) : (
            <div className="rounded-[1.5rem] border border-dashed border-[#d4af37]/35 bg-white/5 p-6 sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#f5dfa1]">
                Booking calendar
              </p>
              <h3 className="mt-3 text-2xl font-semibold text-white">
                Cal.com link not configured yet
              </h3>
              <p className="mt-3 text-sm leading-7 text-slate-300">
                Add your live event URL to{" "}
                <code className="rounded bg-black/30 px-1.5 py-0.5 text-[#f5dfa1]">
                  CAL_COM_BOOKING_URL
                </code>{" "}
                in <code className="rounded bg-black/30 px-1.5 py-0.5">.env</code>, then
                restart the server.
              </p>
              <pre className="mt-5 overflow-x-auto rounded-2xl bg-black/40 p-4 text-xs text-slate-300">
                CAL_COM_BOOKING_URL=&quot;https://cal.com/your-username/free-consultation&quot;
              </pre>
              <Link
                href={whatsappLink}
                className="mt-6 inline-flex rounded-full bg-[#d4af37] px-5 py-3 text-sm font-semibold text-[#073646] hover:bg-white"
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
