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
  { id: "hours", label: "Working Hours" },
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
    <div className="border-t border-[#073646]/10 py-5 first:border-t-0 first:pt-0">
      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#087d8c]">
        {label}
      </p>
      {href ? (
        <a
          href={href}
          target="_blank"
          rel="noreferrer"
          className="mt-3 inline-flex items-center gap-2 text-sm text-[#073646] underline decoration-[#d4af37]/70 underline-offset-4"
        >
          {value}
          <SquareArrowOutUpRight className="h-4 w-4" />
        </a>
      ) : (
        <p className="mt-3 text-sm leading-7 text-slate-700">{value}</p>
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
    <div className="brand-surface text-[#073646]">
      <section className="relative isolate overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src={country.image}
            alt={`${country.name} embassy hero`}
            fill
            priority
            className="object-cover"
          />
          <div className="absolute inset-0 bg-[#071f29]/65" />
          <div className="mesh-overlay absolute inset-0 opacity-15" />
        </div>

        <div className="relative mx-auto max-w-7xl px-6 py-20 text-white lg:px-8 lg:py-28">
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
              <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-100">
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

      <section className="sticky top-[73px] z-30 border-b border-[#073646]/10 bg-[#f7fbfc]/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl gap-2 overflow-x-auto px-6 py-4 lg:px-8">
          {tabItems.map((tab) => (
            <a
              key={tab.id}
              href={`#${tab.id}`}
              className="shrink-0 rounded-full border border-[#073646]/10 bg-white px-4 py-2 text-xs font-semibold text-[#073646] transition hover:border-[#d4af37]/50 hover:bg-[#073646] hover:text-white"
            >
              {tab.label}
            </a>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl space-y-8 px-6 py-12 lg:px-8">
        <Reveal>
          <div
            id="presence"
            className="teal-card rounded-[2rem] border border-[#073646]/10 p-8 shadow-xl shadow-[#073646]/5"
          >
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-[#d4af37]/15 p-3 text-[#b68c14]">
                <Building2 className="h-5 w-5" />
              </div>
              <h2 className="text-3xl font-semibold text-[#073646]">
                Embassy Presence in Qatar
              </h2>
            </div>
            <p className="mt-5 max-w-4xl leading-8 text-slate-700">{details.presence}</p>
          </div>
        </Reveal>

        <Reveal delay={0.05}>
          <div
            id="contact"
            className="teal-card rounded-[2rem] border border-[#073646]/10 p-8 shadow-xl shadow-[#073646]/5"
          >
            <div className="mb-6 flex items-center gap-3">
              <div className="rounded-xl bg-[#d4af37]/15 p-3 text-[#b68c14]">
                <Phone className="h-5 w-5" />
              </div>
              <h2 className="text-3xl font-semibold text-[#073646]">
                Embassy Contact Details
              </h2>
            </div>
            <DetailRow label="Official Name of the Mission" value={details.officialName} />
            <DetailRow label="Address" value={details.address} />
            <DetailRow label="Contact Number" value={details.phone} />
            <DetailRow label="Email" value={details.email} href={`mailto:${details.email}`} />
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
            className="teal-card rounded-[2rem] border border-[#073646]/10 p-8 shadow-xl shadow-[#073646]/5"
          >
            <div className="mb-6 flex items-center gap-3">
              <div className="rounded-xl bg-[#d4af37]/15 p-3 text-[#b68c14]">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <h2 className="text-3xl font-semibold text-[#073646]">
                Services Offered by the Embassy
              </h2>
            </div>
            <div className="space-y-5">
              {details.services.map((service) => (
                <div key={service} className="border-t border-[#073646]/10 pt-5 first:border-t-0 first:pt-0">
                  <p className="leading-7 text-slate-700">{service}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <Reveal delay={0.15}>
            <div
              id="consular"
              className="teal-card rounded-[2rem] border border-[#073646]/10 p-8 shadow-xl shadow-[#073646]/5"
            >
              <div className="mb-6 flex items-center gap-3">
                <div className="rounded-xl bg-[#d4af37]/15 p-3 text-[#b68c14]">
                  <Globe className="h-5 w-5" />
                </div>
                <h2 className="text-3xl font-semibold text-[#073646]">
                  Consular & Additional Information
                </h2>
              </div>
              <ul className="space-y-4 text-slate-700">
                {details.consularInfo.map((item) => (
                  <li key={item} className="rounded-2xl border border-[#073646]/8 bg-white/70 px-5 py-4 leading-7">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="space-y-8">
              <div
                id="location"
                className="teal-card rounded-[2rem] border border-[#073646]/10 p-8 shadow-xl shadow-[#073646]/5"
              >
                <div className="mb-6 flex items-center gap-3">
                  <div className="rounded-xl bg-[#d4af37]/15 p-3 text-[#b68c14]">
                    <MapPinned className="h-5 w-5" />
                  </div>
                  <h2 className="text-3xl font-semibold text-[#073646]">Location Map</h2>
                </div>
                <div className="rounded-[1.5rem] bg-[#073646] p-6 text-white">
                  <p className="text-sm uppercase tracking-[0.22em] text-[#f5dfa1]">
                    Map Label
                  </p>
                  <p className="mt-3 text-xl font-semibold">{details.mapLabel}</p>
                  <p className="mt-3 text-slate-200">{details.address}</p>
                </div>
              </div>

              <div
                id="hours"
                className="teal-card rounded-[2rem] border border-[#073646]/10 p-8 shadow-xl shadow-[#073646]/5"
              >
                <div className="mb-6 flex items-center gap-3">
                  <div className="rounded-xl bg-[#d4af37]/15 p-3 text-[#b68c14]">
                    <Clock3 className="h-5 w-5" />
                  </div>
                  <h2 className="text-3xl font-semibold text-[#073646]">Working Hours</h2>
                </div>
                <div className="space-y-3">
                  {details.workingHours.map((item) => (
                    <div
                      key={item}
                      className="rounded-2xl border border-[#073646]/8 bg-white/70 px-5 py-4 text-slate-700"
                    >
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
