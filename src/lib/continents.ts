import type { DirectoryCountry } from "@/lib/countries";

/** Classic 7-continent model used in the Countries mega menu / sheet. */
export type ContinentId =
  | "Africa"
  | "Antarctica"
  | "Asia"
  | "Europe"
  | "North America"
  | "Oceania"
  | "South America";

export const CONTINENT_ORDER: ContinentId[] = [
  "Asia",
  "Europe",
  "Africa",
  "North America",
  "South America",
  "Oceania",
  "Antarctica",
];

export function continentToParam(id: ContinentId) {
  return id.toLowerCase().replace(/\s+/g, "-");
}

export function paramToContinent(value?: string | null): ContinentId | null {
  if (!value) return null;
  const normalized = decodeURIComponent(value).trim().toLowerCase().replace(/\s+/g, "-");
  return (
    CONTINENT_ORDER.find((id) => continentToParam(id) === normalized) ?? null
  );
}

export function countriesHrefForContinent(continent?: ContinentId | "All" | null) {
  if (!continent || continent === "All") return "/countries";
  return `/countries?continent=${continentToParam(continent)}`;
}

export const CONTINENT_META: Record<
  ContinentId,
  { label: string; blurb: string; mapImage: string }
> = {
  Asia: {
    label: "Asia",
    blurb: "Gulf, South Asia, East Asia and beyond.",
    mapImage:
      "https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=1200&q=80",
  },
  Europe: {
    label: "Europe",
    blurb: "Schengen, UK and mainland European pathways.",
    mapImage:
      "https://images.unsplash.com/photo-1467269204594-9661b134dd2b?auto=format&fit=crop&w=1200&q=80",
  },
  Africa: {
    label: "Africa",
    blurb: "From North Africa to Southern Africa visa corridors.",
    mapImage:
      "https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&w=1200&q=80",
  },
  "North America": {
    label: "North America",
    blurb: "USA, Canada, Mexico, Central America & Caribbean.",
    mapImage:
      "https://images.unsplash.com/photo-1501594907352-04cda38ebc29?auto=format&fit=crop&w=1200&q=80",
  },
  "South America": {
    label: "South America",
    blurb: "Brazil, Argentina, Andes and Southern Cone.",
    mapImage:
      "https://images.unsplash.com/photo-1483729558449-99ef03a8a7f0?auto=format&fit=crop&w=1200&q=80",
  },
  Oceania: {
    label: "Oceania",
    blurb: "Australia, New Zealand and Pacific islands.",
    mapImage:
      "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?auto=format&fit=crop&w=1200&q=80",
  },
  Antarctica: {
    label: "Antarctica",
    blurb: "Polar research stations — no residential visa pathways.",
    mapImage:
      "https://images.unsplash.com/photo-1516715094487-88a9a1c5f04c?auto=format&fit=crop&w=1200&q=80",
  },
};

/** Official Wikimedia world map, served locally for pixel fidelity. */
export const OFFICIAL_WORLD_MAP = "/maps/world-official.png";

/** Camera focus for each continent on the official 950×620 world map. */
export const CONTINENT_CAMERA: Record<
  ContinentId,
  { scale: number; x: number; y: number }
> = {
  Asia: { scale: 1.85, x: 71, y: 36 },
  Europe: { scale: 2.35, x: 51, y: 26 },
  Africa: { scale: 1.95, x: 52, y: 54 },
  "North America": { scale: 1.85, x: 24, y: 36 },
  "South America": { scale: 2.05, x: 30, y: 66 },
  Oceania: { scale: 2.15, x: 82, y: 66 },
  Antarctica: { scale: 1.75, x: 50, y: 88 },
};

/** Project lat/lng onto the official map viewBox (equirectangular fit). */
export function projectLatLng(
  lat: number,
  lng: number,
  width = 950,
  height = 620
) {
  const x = ((lng + 180) / 360) * width;
  const y = ((90 - lat) / 180) * height;
  return {
    x: Math.min(width - 4, Math.max(4, x)),
    y: Math.min(height - 4, Math.max(4, y)),
  };
}

/**
 * Map a directory country onto the classic 7-continent model.
 * world-countries uses "Americas" — we split North / South by subregion.
 */
export function getContinentId(country: Pick<DirectoryCountry, "region" | "subregion">): ContinentId | null {
  const region = country.region;
  const sub = country.subregion;

  if (region === "Asia") return "Asia";
  if (region === "Europe") return "Europe";
  if (region === "Africa") return "Africa";
  if (region === "Oceania") return "Oceania";
  if (region === "Antarctic" || region === "Antarctica") return "Antarctica";

  if (region === "Americas") {
    if (sub === "South America") return "South America";
    // Northern America, Central America, Caribbean → North America (7-continent model)
    return "North America";
  }

  return null;
}

export function getCountriesForContinent(
  countries: DirectoryCountry[],
  continent: ContinentId
) {
  return countries.filter((country) => getContinentId(country) === continent);
}

export function countByContinent(countries: DirectoryCountry[]) {
  const counts = Object.fromEntries(
    CONTINENT_ORDER.map((id) => [id, 0])
  ) as Record<ContinentId, number>;

  for (const country of countries) {
    const id = getContinentId(country);
    if (id) counts[id] += 1;
  }

  return counts;
}
