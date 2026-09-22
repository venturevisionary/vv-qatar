"use client";

import Image from "next/image";
import Link from "next/link";
import {
  Building2,
  Clock3,
  Globe,
  MapPinned,
  Phone,
  ShieldCheck,
  SquareArrowOutUpRight,
} from "lucide-react";

import type { DirectoryCountry } from "@/lib/countries";
import { isWikimediaImage } from "@/lib/country-images";
import type { EmbassyContent } from "@/lib/content";
import { Reveal } from "@/components/shared/reveal";

type EmbassyDetailViewProps = {
  country: DirectoryCountry;
  embassy?: EmbassyContent | null;
};

const tabItems = [
  { id: "presence", label: "Presence" },
  { id: "contact", label: "Embassy Contact Details" },
  { id: "services", label: "Services Offered" },
  { id: "consular", label: "Consular Information" },
  { id: "location", label: "Location Map" },
  { id: "hours", label: "Opening Hours" },
];

function toPrettyOfficialName(countryName: string) {
  return `Embassy of ${countryName} in the State of Qatar`;
}

function getEmbassyData(
  country: DirectoryCountry,
  embassy?: EmbassyContent | null
) {
  return {
    heroTitle: `${country.name} Embassy in Qatar`,
    officialName: embassy?.name ?? toPrettyOfficialName(country.name),
    city: "Doha",
    missionType: "Embassy Presence",
    address: embassy?.address ?? "Official address pending verification",
    phone: embassy?.phone ?? "Contact the mission for current phone details",
    email: embassy?.email ?? "Contact the mission for current email details",
    website: embassy?.website ?? "Official website not listed",
    websiteHref: embassy?.website,
    presence:
      `${country.name} and Qatar maintain diplomatic and consular engagement through embassy-level coordination, helping travelers, residents, and official visitors with mission-related assistance.`,
    services:
      embassy?.services && embassy.services.length > 0
        ? embassy.services
        : [
            "Visa support and visitor document guidance",
            "Passport issuance or renewal guidance for nationals",
            "Document attestation and legalization assistance",
            "Civil and consular support for residents abroad",
            "Emergency assistance information for nationals in Qatar",
          ],
    consularInfo:
      embassy?.consularInfo && embassy.consularInfo.length > 0
        ? embassy.consularInfo
        : [
            "Applicants should verify appointment or walk-in policy before visiting.",
            "Original ID and passport copies are typically required for most requests.",
            "Processing time varies depending on document type and embassy policy.",
            "Holiday schedules may differ from normal working days in Qatar.",
          ],
    workingHours:
      embassy?.hours && embassy.hours.length > 0
        ? embassy.hours
        : [
            embassy?.workingHours ??
              "Confirm appointment policy and opening hours before visiting.",
          ],
    mapLabel: `${country.name} Embassy Location in Doha`,
    mapUrl: embassy?.mapUrl,
  };
}

function DetailRow({
  label,
  value,
  href,
}: {
  label: string;
  value: string;
  href?: string;
}) {
  return (
    <div className="border-t border-[#073646]/10 py-5 first:border-t-0 first:pt-0 sm:py-6">
      <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#087d8c] sm:text-[13px]">
        {label}
      </p>
      {href ? (
        <a
          href={href}
          target={href.startsWith("mailto:") || href.startsWith("tel:") ? undefined : "_blank"}
          rel={href.startsWith("http") ? "noreferrer" : undefined}
          className="mt-2 inline-flex items-center gap-2 text-base font-semibold leading-7 text-[#073646] underline decoration-[#d4af37]/80 underline-offset-4 sm:text-lg sm:leading-8"
        >
          {value}
          {href.startsWith("http") ? <SquareArrowOutUpRight className="h-4 w-4 shrink-0" /> : null}
        </a>
      ) : (
        <p className="mt-2 text-base font-semibold leading-7 text-[#073646] sm:text-lg sm:leading-8">
          {value}
        </p>
      )}
    </div>
  );
}

export function EmbassyDetailView({
  country,
  embassy,
}: EmbassyDetailViewProps) {
  const details = getEmbassyData(country, embassy);

  return (
    <div className="brand-surface min-w-0 overflow-x-clip text-[#073646]">
      <section className="relative isolate -mt-[var(--site-header-height)] overflow-x-clip overflow-y-hidden pt-[var(--site-header-height)]">
        <div className="absolute inset-0">
          <Image
            src={country.image}
            alt={`${country.name} embassy hero`}
            fill
            priority
            unoptimized={isWikimediaImage(country.image)}
            className="object-cover"
          />
          <div className="absolute inset-0 bg-[#071f29]/65" />
          <div className="mesh-overlay absolute inset-0 opacity-15" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 py-16 text-white sm:px-6 lg:px-8 lg:py-28">
          <Reveal eager>
            <div className="flex items-center gap-2 text-xs text-slate-200">
              <Link href="/" className="hover:text-white">
                Home
              </Link>
              <span>/</span>
              <Link href="/embassies" className="hover:text-white">
                Embassies
              </Link>
              <span>/</span>
              <span>{country.name}</span>
            </div>

            <div className="mt-8 max-w-4xl">
              <div className="mb-6 flex items-center gap-4">
                <div className="relative h-16 w-16 overflow-hidden rounded-2xl border border-white/25 bg-white/10">
                  <Image
                    src={country.flagImage}
                    alt={`${country.name} flag`}
                    fill
                    sizes="64px"
                    className="object-cover"
                  />
                </div>
                <span className="rounded-full border border-[#d4af37]/40 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.26em] text-[#f5dfa1]">
                  {country.region}
                </span>
              </div>

              <h1 className="max-w-3xl text-5xl font-semibold tracking-tight sm:text-6xl">
                {details.heroTitle}
              </h1>
              <p className="mt-5 max-w-3xl text-lg leading-8 text-white sm:text-xl sm:leading-9">
                {details.presence}
              </p>
            </div>

            <div className="mt-10 grid gap-4 lg:grid-cols-3">
              <div className="rounded-[1.5rem] border border-white/15 bg-white/10 p-5 backdrop-blur">
                <p className="text-xs uppercase tracking-[0.22em] text-[#f5dfa1]">Capital</p>
                <p className="mt-2 text-xl font-semibold">{country.capital}</p>
              </div>
              <div className="rounded-[1.5rem] border border-white/15 bg-white/10 p-5 backdrop-blur">
                <p className="text-xs uppercase tracking-[0.22em] text-[#f5dfa1]">
                  Official Name
                </p>
                <p className="mt-2 text-xl font-semibold">{details.officialName}</p>
              </div>
              <div className="rounded-[1.5rem] border border-white/15 bg-white/10 p-5 backdrop-blur">
                <p className="text-xs uppercase tracking-[0.22em] text-[#f5dfa1]">Region</p>
                <p className="mt-2 text-xl font-semibold">{country.subregion}</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="sticky top-[73px] z-30 border-b border-[#073646]/10 bg-[#f7fbfc]/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl gap-2 overflow-x-auto px-4 py-3.5 sm:px-6 lg:px-8">
          {tabItems.map((tab) => (
            <a
              key={tab.id}
              href={`#${tab.id}`}
              className="shrink-0 rounded-full border border-[#073646]/12 bg-white px-3.5 py-2 text-[12px] font-semibold text-[#073646] transition hover:border-[#d4af37]/50 hover:bg-[#073646] hover:text-white sm:px-4 sm:text-sm"
            >
              {tab.label}
            </a>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl space-y-6 px-4 py-10 sm:space-y-8 sm:px-6 sm:py-12 lg:px-8">
        <Reveal>
          <div
            id="presence"
            className="teal-card rounded-[1.75rem] border border-[#073646]/10 p-6 shadow-xl shadow-[#073646]/5 sm:rounded-[2rem] sm:p-8"
          >
            <div className="flex items-start gap-3 sm:items-center">
              <div className="rounded-xl bg-[#d4af37]/15 p-3 text-[#b68c14]">
                <Building2 className="h-5 w-5" />
              </div>
              <h2 className="font-heading text-2xl font-semibold leading-tight text-[#073646] sm:text-3xl">
                Embassy Presence in Qatar
              </h2>
            </div>
            <p className="mt-5 max-w-4xl text-base leading-8 text-[#1f3d48] sm:text-lg sm:leading-9">
              {details.presence}
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.05}>
          <div
            id="contact"
            className="teal-card rounded-[1.75rem] border border-[#073646]/10 p-6 shadow-xl shadow-[#073646]/5 sm:rounded-[2rem] sm:p-8"
          >
            <div className="mb-2 flex items-start gap-3 sm:mb-4 sm:items-center">
              <div className="rounded-xl bg-[#d4af37]/15 p-3 text-[#b68c14]">
                <Phone className="h-5 w-5" />
              </div>
              <h2 className="font-heading text-2xl font-semibold leading-tight text-[#073646] sm:text-3xl">
                Embassy Contact Details
              </h2>
            </div>
            <DetailRow label="Official Name of the Mission" value={details.officialName} />
            <DetailRow label="Address" value={details.address} />
            <DetailRow
              label="Contact Number"
              value={details.phone}
              href={
                details.phone.includes("+974") || details.phone.startsWith("(")
                  ? `tel:${details.phone.replace(/[^\d+]/g, "")}`
                  : undefined
              }
            />
            <DetailRow
              label="Email"
              value={details.email}
              href={details.email.includes("@") ? `mailto:${details.email}` : undefined}
            />
            <DetailRow
              label="Official Website"
              value={details.website}
              href={details.websiteHref}
            />
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div
            id="services"
            className="teal-card rounded-[1.75rem] border border-[#073646]/10 p-6 shadow-xl shadow-[#073646]/5 sm:rounded-[2rem] sm:p-8"
          >
            <div className="mb-6 flex items-start gap-3 sm:items-center">
              <div className="rounded-xl bg-[#d4af37]/15 p-3 text-[#b68c14]">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <h2 className="font-heading text-2xl font-semibold leading-tight text-[#073646] sm:text-3xl">
                Services Offered by the Embassy
              </h2>
            </div>
            <div className="space-y-4">
              {details.services.map((service) => (
                <div
                  key={service}
                  className="border-t border-[#073646]/10 pt-4 first:border-t-0 first:pt-0 sm:pt-5"
                >
                  <p className="text-base leading-8 text-[#1f3d48] sm:text-lg sm:leading-8">
                    {service}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        <div className="grid gap-6 sm:gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <Reveal delay={0.15}>
            <div
              id="consular"
              className="teal-card rounded-[1.75rem] border border-[#073646]/10 p-6 shadow-xl shadow-[#073646]/5 sm:rounded-[2rem] sm:p-8"
            >
              <div className="mb-6 flex items-start gap-3 sm:items-center">
                <div className="rounded-xl bg-[#d4af37]/15 p-3 text-[#b68c14]">
                  <Globe className="h-5 w-5" />
                </div>
                <h2 className="font-heading text-2xl font-semibold leading-tight text-[#073646] sm:text-3xl">
                  Consular & Additional Information
                </h2>
              </div>
              <ul className="space-y-3 text-[#1f3d48]">
                {details.consularInfo.map((item) => (
                  <li
                    key={item}
                    className="rounded-2xl border border-[#073646]/8 bg-white px-4 py-4 text-base leading-8 sm:px-5 sm:text-lg sm:leading-8"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="space-y-6 sm:space-y-8">
              <div
                id="location"
                className="teal-card rounded-[1.75rem] border border-[#073646]/10 p-6 shadow-xl shadow-[#073646]/5 sm:rounded-[2rem] sm:p-8"
              >
                <div className="mb-6 flex items-start gap-3 sm:items-center">
                  <div className="rounded-xl bg-[#d4af37]/15 p-3 text-[#b68c14]">
                    <MapPinned className="h-5 w-5" />
                  </div>
                  <h2 className="font-heading text-2xl font-semibold leading-tight text-[#073646] sm:text-3xl">
                    Location Map
                  </h2>
                </div>
                <div className="rounded-[1.5rem] bg-[#073646] p-5 text-white sm:p-6">
                  <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#f5dfa1]">
                    Location
                  </p>
                  <p className="mt-3 text-xl font-semibold leading-snug sm:text-2xl">
                    {details.mapLabel}
                  </p>
                  <p className="mt-3 text-base leading-7 text-slate-100 sm:text-lg sm:leading-8">
                    {details.address}
                  </p>
                  {details.mapUrl ? (
                    <a
                      href={details.mapUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#d4af37] px-4 py-2.5 text-sm font-semibold text-[#073646] hover:bg-white"
                    >
                      Open in Google Maps
                      <SquareArrowOutUpRight className="h-4 w-4" />
                    </a>
                  ) : null}
                </div>
              </div>

              <div
                id="hours"
                className="teal-card rounded-[1.75rem] border border-[#073646]/10 p-6 shadow-xl shadow-[#073646]/5 sm:rounded-[2rem] sm:p-8"
              >
                <div className="mb-6 flex items-start gap-3 sm:items-center">
                  <div className="rounded-xl bg-[#d4af37]/15 p-3 text-[#b68c14]">
                    <Clock3 className="h-5 w-5" />
                  </div>
                  <h2 className="font-heading text-2xl font-semibold leading-tight text-[#073646] sm:text-3xl">
                    Opening Hours
                  </h2>
                </div>
                <div className="space-y-2">
                  {details.workingHours.map((item) => {
                    const [day, ...rest] = item.split(":");
                    const time = rest.join(":").trim();
                    const closed = /closed/i.test(time);
                    return (
                      <div
                        key={item}
                        className="flex items-center justify-between gap-4 rounded-2xl border border-[#073646]/10 bg-white px-4 py-3.5 sm:px-5"
                      >
                        <span className="text-base font-semibold text-[#073646] sm:text-lg">
                          {day?.trim() || item}
                        </span>
                        <span
                          className={`text-base font-semibold sm:text-lg ${
                            closed ? "text-slate-400" : "text-[#087d8c]"
                          }`}
                        >
                          {time || item}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            <p className="mt-8 text-center text-sm leading-7 text-slate-500">
              Contact details sourced from the official{" "}
              <a
                href="https://hukoomi.gov.qa/en/directory?path=embassies"
                target="_blank"
                rel="noreferrer"
                className="font-semibold text-[#087d8c] hover:underline"
              >
                Hukoomi embassies directory
              </a>
              .
            </p>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
