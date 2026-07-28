import rawCountries from "world-countries";

type RawCountry = {
  cca2?: string;
  cca3?: string;
  capital?: string[];
  region?: string;
  subregion?: string;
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
  flag: string;
};

function toSlug(value: string) {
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

export const allCountries: DirectoryCountry[] = (rawCountries as RawCountry[])
  .map((country) => {
    const name = country.name?.common ?? "Unknown";
    const code = country.cca2 ?? country.cca3 ?? "XX";

    return {
      name,
      slug: toSlug(name),
      code,
      capital: country.capital?.[0] ?? "Not listed",
      region: country.region ?? "Other",
      subregion: country.subregion ?? "Global",
      flag: code.length === 2 ? flagFromCode(code) : "🌍",
    };
  })
  .sort((a, b) => a.name.localeCompare(b.name));

export const countryRegions = Array.from(
  new Set(allCountries.map((country) => country.region))
).sort();
