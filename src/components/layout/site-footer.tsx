import Link from "next/link";
import {
  ArrowRight,
  ArrowUp,
  Clock3,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";

import { CalBookingEmbed } from "@/components/shared/cal-booking-embed";
import { BrandLogo } from "@/components/shared/brand-logo";
import { NewsletterSubscribeForm } from "@/components/shared/newsletter-subscribe-form";
import { Reveal } from "@/components/shared/reveal";
import { SocialLink } from "@/components/shared/social-link";
import { businessServiceCategories } from "@/data/business-services";
import { legalDocumentsNav } from "@/data/legal";
import { getGlobalContent } from "@/lib/content";
import { getCalComBooking } from "@/lib/env";

type SiteFooterProps = {
  /** Contact already shows the full booking widget, skip the footer duplicate. */
  hideCalBooking?: boolean;
};

export async function SiteFooter({ hideCalBooking = false }: SiteFooterProps = {}) {
  const {
    businessHours,
    officeLocations,
    siteConfig,
    socialLinks,
  } = await getGlobalContent();
  const office = officeLocations[0];
  const calBooking = hideCalBooking ? null : getCalComBooking();

  return (
    <footer className="site-footer-chrome relative isolate overflow-hidden text-white">
      <div className="site-footer-separator" aria-hidden="true">
        <span />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            "linear-gradient(165deg, #010405 0%, #061316 42%, #020809 100%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(circle_at_10%_0%,rgba(212,175,55,0.14),transparent_28%),radial-gradient(circle_at_90%_18%,rgba(8,125,140,0.16),transparent_24%)]"
      />
      <div
        aria-hidden="true"
        className="mesh-overlay pointer-events-none absolute inset-0 z-0 opacity-[0.05]"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-[calc(7.5rem+env(safe-area-inset-bottom))] pt-12 sm:px-6 sm:pb-10 sm:pt-14 lg:px-8 lg:pb-8 lg:pt-16">
        <div className="grid gap-10 lg:grid-cols-[0.95fr_1.15fr_0.8fr] lg:gap-16">
          <Reveal eager variant="up">
            <BrandLogo size="footer" />
            <div className="mt-5 flex items-center gap-3">
              <span className="h-px w-10 bg-[#d4af37]" />
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#f5dfa1] sm:text-sm sm:tracking-[0.28em]">
                Visa & business simplified
              </p>
            </div>
            <h2 className="mt-5 max-w-md text-3xl font-semibold leading-tight sm:mt-6 sm:text-5xl">
              Consultancy tailored for visas and business growth.
            </h2>
            <p className="mt-4 max-w-md text-sm leading-7 text-slate-300 sm:mt-5 sm:text-base">
              Qatar-based support for visa applications, company formation, corporate PRO,
              and compliance, from first consultation to final submission.
            </p>

            <Link
              href="/eligibility"
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-6 py-3 font-semibold text-[#073646] transition hover:bg-[#d4af37] sm:mt-8 sm:w-auto"
            >
              Book a Free Consultation
              <ArrowRight className="h-4 w-4" />
            </Link>

            <div className="mt-7 flex flex-wrap gap-3">
              {socialLinks.map((link) => (
                <SocialLink
                  key={link.label}
                  label={link.label}
                  href={link.href}
                  handle={link.handle}
                  variant="dark"
                />
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.08} variant="up">
            <p className="text-lg font-semibold text-white">Contact Us</p>
            <div className="mt-6 space-y-5">
              <a
                href={`tel:${siteConfig.phoneNumber}`}
                className="group flex items-start gap-4"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/5 text-[#f5dfa1] transition group-hover:border-[#d4af37]/50 group-hover:bg-[#087d8c]/30">
                  <Phone className="h-5 w-5" />
                </span>
                <span>
                  <span className="block text-xs uppercase tracking-[0.2em] text-slate-500">
                    Call or WhatsApp
                  </span>
                  <span className="mt-1 block font-semibold text-white">
                    {siteConfig.phoneNumber}
                  </span>
                </span>
              </a>

              <a
                href={`mailto:${siteConfig.contactEmail}`}
                className="group flex items-start gap-4"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/5 text-[#f5dfa1] transition group-hover:border-[#d4af37]/50 group-hover:bg-[#087d8c]/30">
                  <Mail className="h-5 w-5" />
                </span>
                <span>
                  <span className="block text-xs uppercase tracking-[0.2em] text-slate-500">
                    Email Us
                  </span>
                  <span className="mt-1 block font-semibold text-white">
                    {siteConfig.contactEmail}
                  </span>
                </span>
              </a>

              <a
                href={siteConfig.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="group flex items-start gap-4"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/5 text-[#f5dfa1] transition group-hover:border-[#d4af37]/50 group-hover:bg-[#087d8c]/30">
                  <MapPin className="h-5 w-5" />
                </span>
                <span>
                  <span className="block text-xs uppercase tracking-[0.2em] text-slate-500">
                    Visit Our Office
                  </span>
                  <span className="mt-1 block max-w-sm leading-6 text-white">
                    {office.address}
                  </span>
                </span>
              </a>
            </div>

            <div className="mt-8">
              <p className="font-semibold text-white">Subscribe to our newsletter</p>
              <NewsletterSubscribeForm sourcePage="/footer" variant="footer" />
            </div>
          </Reveal>

          <Reveal delay={0.14} variant="scale">
            {calBooking ? (
              <CalBookingEmbed
                calLink={calBooking.calLink}
                bookingUrl={calBooking.bookingUrl}
                compact
              />
            ) : (
              <div
                className="overflow-hidden rounded-[2rem] border border-white/15 p-6 shadow-[0_22px_60px_rgba(0,0,0,0.38)] backdrop-blur"
                style={{ backgroundColor: "rgba(18, 27, 29, 0.96)" }}
              >
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#f5dfa1]">
                      Doha Office
                    </p>
                    <h3 className="mt-2 text-2xl font-semibold text-white">Business Hours</h3>
                  </div>
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#087d8c]/30 text-[#f5dfa1]">
                    <Clock3 className="h-6 w-6" />
                  </span>
                </div>

                <div className="mt-6 space-y-1.5">
                  {businessHours.map((item) => (
                    <div
                      key={item.day}
                      className={`flex items-center justify-between gap-4 rounded-xl px-3 py-2.5 text-sm ${
                        item.day === "Friday"
                          ? "bg-[#d4af37] font-semibold text-[#073646]"
                          : "border border-white/[0.06] bg-black/25 text-slate-200"
                      }`}
                    >
                      <span>{item.day}</span>
                      <span>{item.hours}</span>
                    </div>
                  ))}
                </div>

                <a
                  href={`https://wa.me/${siteConfig.whatsappNumber}`}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-6 flex items-center justify-center gap-2 rounded-full bg-white px-5 py-3 font-semibold text-[#073646] hover:bg-[#d4af37]"
                >
                  <MessageCircle className="h-5 w-5 text-[#087d8c]" />
                  Get Free Consultation
                </a>
              </div>
            )}
          </Reveal>
        </div>

        <Reveal delay={0.1} className="mt-14 border-y border-white/10 py-8">
          <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[#f5dfa1]">
                Our Qatar Office
              </p>
              <div className="mt-4 flex items-start gap-4">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-[#d4af37]" />
                <div>
                  <p className="text-lg font-semibold text-white">
                    {office.area}, {office.city}, {office.country}
                  </p>
                  <p className="mt-2 max-w-3xl leading-7 text-slate-400">
                    {office.address}
                  </p>
                </div>
              </div>
            </div>
            <div className="flex flex-wrap gap-3 lg:justify-end">
              <Link
                href="/services"
                className="rounded-full border border-white/10 px-4 py-2 text-sm text-slate-300 hover:border-[#d4af37]/50 hover:text-[#f5dfa1]"
              >
                All Services
              </Link>
              <Link
                href="/services#visa-services"
                className="rounded-full border border-white/10 px-4 py-2 text-sm text-slate-300 hover:border-[#d4af37]/50 hover:text-[#f5dfa1]"
              >
                Visa Consultancy
              </Link>
              {businessServiceCategories.slice(0, 4).map((category) => (
                <Link
                  key={category.id}
                  href={`/services#${category.id}`}
                  className="rounded-full border border-white/10 px-4 py-2 text-sm text-slate-300 hover:border-[#d4af37]/50 hover:text-[#f5dfa1]"
                >
                  {category.label}
                </Link>
              ))}
              <Link
                href="/countries"
                className="rounded-full border border-white/10 px-4 py-2 text-sm text-slate-300 hover:border-[#d4af37]/50 hover:text-[#f5dfa1]"
              >
                Countries
              </Link>
              <Link
                href="/business-launch"
                className="rounded-full border border-white/10 px-4 py-2 text-sm text-slate-300 hover:border-[#d4af37]/50 hover:text-[#f5dfa1]"
              >
                Business Launch
              </Link>
              <Link
                href="/visa-types"
                className="rounded-full border border-white/10 px-4 py-2 text-sm text-slate-300 hover:border-[#d4af37]/50 hover:text-[#f5dfa1]"
              >
                Visa Types
              </Link>
              <Link
                href="/career"
                className="rounded-full border border-white/10 px-4 py-2 text-sm text-slate-300 hover:border-[#d4af37]/50 hover:text-[#f5dfa1]"
              >
                Career
              </Link>
              <Link
                href="/embassies"
                className="rounded-full border border-white/10 px-4 py-2 text-sm text-slate-300 hover:border-[#d4af37]/50 hover:text-[#f5dfa1]"
              >
                Embassies
              </Link>
              <Link
                href="/contact"
                className="rounded-full border border-white/10 px-4 py-2 text-sm text-slate-300 hover:border-[#d4af37]/50 hover:text-[#f5dfa1]"
              >
                Contact
              </Link>
            </div>
          </div>
        </Reveal>

        <div className="mt-10 border-t border-white/10 pt-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[#f5dfa1]">
                Legal & Policies
              </p>
              <p className="mt-2 text-sm text-slate-300">
                © 2026 {siteConfig.name}. All rights reserved.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {legalDocumentsNav.map((item) => (
                <Link
                  key={item.path}
                  href={item.path}
                  className="rounded-full border border-[#d4af37]/35 bg-white/[0.04] px-2 py-1 text-[10px] font-medium leading-none text-slate-200 transition hover:border-[#d4af37] hover:bg-[#087d8c]/30 hover:text-[#f5dfa1]"
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="/sitemap.xml"
                className="rounded-full border border-[#d4af37]/35 bg-white/[0.04] px-2 py-1 text-[10px] font-medium leading-none text-slate-200 transition hover:border-[#d4af37] hover:bg-[#087d8c]/30 hover:text-[#f5dfa1]"
              >
                Sitemap
              </Link>
              <Link
                href="/robots.txt"
                className="rounded-full border border-[#d4af37]/35 bg-white/[0.04] px-2 py-1 text-[10px] font-medium leading-none text-slate-200 transition hover:border-[#d4af37] hover:bg-[#087d8c]/30 hover:text-[#f5dfa1]"
              >
                Robots
              </Link>
              <Link
                href="/llms.txt"
                className="rounded-full border border-[#d4af37]/35 bg-white/[0.04] px-2 py-1 text-[10px] font-medium leading-none text-slate-200 transition hover:border-[#d4af37] hover:bg-[#087d8c]/30 hover:text-[#f5dfa1]"
              >
                LLMs
              </Link>
              <a
                href="#"
                aria-label="Back to top"
                className="flex h-6 w-6 items-center justify-center rounded-full border border-[#d4af37]/35 bg-white/[0.04] text-white transition hover:border-[#d4af37] hover:bg-[#d4af37] hover:text-[#073646]"
              >
                <ArrowUp className="h-3 w-3" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
