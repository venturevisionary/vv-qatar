import type { Metadata } from "next";

import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { ConsultationBookingSection } from "@/components/sections/consultation-booking-section";
import { ContactEnquirySwitcher } from "@/components/shared/contact-enquiry-switcher";
import { Reveal } from "@/components/shared/reveal";
import { PageShell } from "@/components/shared/page-shell";
import { SocialLink } from "@/components/shared/social-link";
import { pageHeroes } from "@/data/page-heroes";
import { getGlobalContent, getPageContent } from "@/lib/content";
import { getCalComBooking } from "@/lib/env";
import { pageMetadata } from "@/lib/seo";

const contactFallback = {
  eyebrow: "Contact",
  title: "Visit us in Rawdat Al Khail or reach our visa experts anytime.",
  description:
    "Call, WhatsApp, or visit our Doha office for consultation support across study, work, visit, business, and migration pathways.",
  heroImage: pageHeroes.contact.image,
  heroAlt: pageHeroes.contact.alt,
};

export async function generateMetadata(): Promise<Metadata> {
  const page = await getPageContent("contact", contactFallback);
  return pageMetadata({
    title: page.title,
    description: page.description,
    path: "/contact",
    image: page.heroImage,
  });
}

export default async function ContactPage() {
  const [globalContent, page] = await Promise.all([
    getGlobalContent(),
    getPageContent("contact", contactFallback),
  ]);
  const { businessHours, officeLocations, siteConfig, socialLinks } =
    globalContent;
  const office = officeLocations[0];
  const calBooking = getCalComBooking();
  const mapsEmbedUrl =
    office?.mapsEmbedUrl ||
    siteConfig.mapsEmbedUrl ||
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3607.82!2d51.5206083!3d25.2752613!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e45cf0f3e4497ab%3A0xc3682460863587b8!2sVenture%20Visionary-%20Visa%20Consultancy%20in%20Qatar!5e0!3m2!1sen!2sqa!4v1722600000000!5m2!1sen!2sqa";

  return (
    <>
      <SiteHeader />
      <PageShell
        eyebrow={page.eyebrow}
        title={page.title}
        description={page.description}
        heroImage={page.heroImage}
        heroImageAlt={page.heroAlt}
        path="/contact"
      >
        <div className="grid gap-6 lg:grid-cols-[1fr_1fr] lg:gap-8">
          <Reveal className="teal-card rounded-[1.5rem] p-5 sm:rounded-[2rem] sm:p-8">
            <p className="text-sm uppercase tracking-[0.25em] text-[#087d8c]">
              Contact Details
            </p>
            <h2 className="mt-3 text-3xl font-semibold text-[#073646]">
              Speak with our visa experts
            </h2>
            <div className="mt-6 space-y-4 text-slate-600">
              <p>
                Email:{" "}
                <a
                  href={`mailto:${siteConfig.contactEmail}`}
                  className="font-semibold text-[#087d8c] hover:text-[#073646]"
                >
                  {siteConfig.contactEmail}
                </a>
              </p>
              <p>
                Phone:{" "}
                <a
                  href={`tel:${siteConfig.phoneNumber}`}
                  className="font-semibold text-[#087d8c] hover:text-[#073646]"
                >
                  {siteConfig.phoneNumber}
                </a>
              </p>
              <p>
                WhatsApp:{" "}
                <a
                  href={`https://wa.me/${siteConfig.whatsappNumber}`}
                  target="_blank"
                  rel="noreferrer"
                  className="font-semibold text-[#087d8c] hover:text-[#073646]"
                >
                  +{siteConfig.whatsappNumber}
                </a>
              </p>
              <p>
                Website:{" "}
                <a
                  href={siteConfig.website}
                  target="_blank"
                  rel="noreferrer"
                  className="font-semibold text-[#087d8c] hover:text-[#073646]"
                >
                  {siteConfig.websiteLabel}
                </a>
              </p>
              <p>Location: {siteConfig.location}</p>
            </div>

            <div className="mt-8">
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#087d8c]">
                Business Hours
              </p>
              <div className="mt-4 space-y-2">
                {businessHours.map((item) => (
                  <div
                    key={item.day}
                    className="flex items-center justify-between gap-4 rounded-2xl border border-[#073646]/8 bg-white/70 px-4 py-3 text-sm"
                  >
                    <span className="font-semibold text-[#073646]">{item.day}</span>
                    <span className="text-slate-600">{item.hours}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              {socialLinks.map((link) => (
                <SocialLink
                  key={link.label}
                  label={link.label}
                  href={link.href}
                  handle={link.handle}
                  variant="light"
                />
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.1} className="teal-card rounded-[1.5rem] p-5 sm:rounded-[2rem] sm:p-8">
            <p className="text-sm uppercase tracking-[0.25em] text-[#087d8c]">
              Office Location
            </p>
            <div className="mt-6 grid gap-4">
              {officeLocations.map((item) => (
                <div key={item.city} className="rounded-3xl bg-[#073646] p-6 text-white">
                  <p className="text-xl font-semibold">
                    {item.area}, {item.city}
                  </p>
                  <p className="mt-1 text-sm text-[#f4e1a1]">{item.country}</p>
                  <p className="mt-4 leading-7 text-slate-200">{item.address}</p>
                  <p className="mt-3 text-[#f4e1a1]">{item.phone}</p>
                  <a
                    href={item.mapsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-5 inline-flex rounded-full border border-[#d4af37]/50 px-5 py-2.5 text-sm font-semibold text-[#f5dfa1] transition hover:bg-[#d4af37] hover:text-[#073646]"
                  >
                    Open in Google Maps
                  </a>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        <Reveal className="mt-8">
          <ContactEnquirySwitcher />
        </Reveal>

        <div className="mt-8">
          <ConsultationBookingSection
            booking={calBooking}
            whatsappNumber={siteConfig.whatsappNumber}
          />
        </div>

        <Reveal className="mt-8 overflow-hidden rounded-[2rem] border border-[#073646]/10 bg-white shadow-[0_24px_60px_rgba(7,54,70,0.08)]">
          <div className="flex flex-col gap-3 border-b border-[#073646]/8 px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#087d8c]">
                Exact Office Map
              </p>
              <h2 className="mt-2 text-2xl font-semibold text-[#073646] sm:text-3xl">
                Venture Visionary, Visa Consultancy in Qatar
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                403 B Ring Rd, Doha · Plus Code 7GGC+46
              </p>
            </div>
            <a
              href={office?.mapsUrl || siteConfig.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex w-fit rounded-full bg-[#073646] px-5 py-3 text-sm font-semibold text-white hover:bg-[#d4af37] hover:text-[#073646]"
            >
              Get directions
            </a>
          </div>
          <div className="relative h-[280px] w-full sm:h-[420px] lg:h-[560px]">
            <iframe
              title="Venture Visionary office location on Google Maps"
              src={mapsEmbedUrl}
              className="absolute inset-0 h-full w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </Reveal>
      </PageShell>
      <SiteFooter hideCalBooking />
    </>
  );
}
