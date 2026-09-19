import rawCountries from "world-countries";

import { getCountryHeroImage } from "@/lib/country-images";

type RawCountry = {
  cca2?: string;
  cca3?: string;
  capital?: string[];
  region?: string;
  subregion?: string;
  latlng?: [number, number];
  /** UN member state (official roster ≈ 193). */
  unMember?: boolean;
  /** Sovereign / independent country flag from world-countries. */
  independent?: boolean;
  name?: {
    common?: string;
  };
};

export type DirectoryCountry = {
  name: string;
  slug: string;
  code: string;
  capital: string;
  region: string;
  subregion: string;
  /** [latitude, longitude] from world-countries */
  latlng: [number, number];
  flag: string;
  flagImage: string;
  image: string;
  imageLabel: string;
  overview?: string;
  visaRequirements?: string;
  documentsRequired?: string[];
  processingTime?: string;
  faqs?: Array<{ question: string; answer: string }>;
  processSteps?: Array<{ title: string; description: string }>;
};

export function toSlug(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function flagFromCode(code: string) {
  return code
    .toUpperCase()
    .split("")
    .map((char) => String.fromCodePoint(127397 + char.charCodeAt(0)))
    .join("");
}

/**
 * Sovereign countries people recognize — UN members / independent states.
 * Excludes territories (Aruba, Bermuda, Antarctica, etc.) from the full ~250 list.
 */
const sovereignRaw = (rawCountries as RawCountry[]).filter(
  (country) => country.unMember === true || country.independent === true
);

export const allCountries: DirectoryCountry[] = sovereignRaw
  .map((country) => {
    const name = country.name?.common ?? "Unknown";
    const code = country.cca2 ?? country.cca3 ?? "XX";
    const slug = toSlug(name);
    const capital = country.capital?.[0] ?? "Not listed";
    const region = country.region ?? "Other";
    const hero = getCountryHeroImage(name, slug, region, capital);

    return {
      name,
      slug,
      code,
      capital,
      region,
      subregion: country.subregion ?? "Global",
      latlng: (country.latlng as [number, number] | undefined) ?? [0, 0],
      flag: code.length === 2 ? flagFromCode(code) : "🌍",
      flagImage:
        code.length === 2
          ? `https://flagcdn.com/w160/${code.toLowerCase()}.png`
          : "https://flagcdn.com/w160/un.png",
      image: hero.image,
      imageLabel: hero.label,
    };
  })
  .sort((a, b) => a.name.localeCompare(b.name));

/** Popular destinations for header menu and home preview (order preserved). */
export const MENU_COUNTRY_SLUGS = [
  "united-arab-emirates",
  "qatar",
  "saudi-arabia",
  "bahrain",
  "oman",
  "kuwait",
  "egypt",
  "united-kingdom",
  "canada",
  "united-states",
  "australia",
  "germany",
  "france",
  "italy",
  "india",
  "pakistan",
  "turkey",
  "malaysia",
  "philippines",
  "czechia",
] as const;

export const menuCountries = MENU_COUNTRY_SLUGS.map((slug) =>
  allCountries.find((country) => country.slug === slug)
).filter((country): country is DirectoryCountry => Boolean(country));

export const homePreviewCountries = menuCountries.slice(0, 8);

export const countryRegions = Array.from(
  new Set(allCountries.map((country) => country.region))
).sort();

export const SOVEREIGN_COUNTRY_SLUGS = new Set(
  allCountries.map((country) => country.slug)
);
