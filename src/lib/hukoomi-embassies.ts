import hukoomiEmbassiesJson from "@/data/hukoomi-embassies.json";

export type HukoomiEmbassy = {
  title: string;
  slug: string;
  countryName: string;
  matched: boolean;
  address: string;
  phone: string;
  email: string;
  website: string;
  source: string;
  hours?: string[];
  workingHours?: string;
  mapUrl?: string;
  description?: string;
  latitude?: string | null;
  longitude?: string | null;
};

export const hukoomiEmbassies = hukoomiEmbassiesJson as HukoomiEmbassy[];

export const HUKOOMI_EMBASSY_SLUGS = new Set(
  hukoomiEmbassies.map((item) => item.slug)
);

/** Extra country slugs needed for Hukoomi missions but outside the UN/sovereign filter. */
export const HUKOOMI_EXTRA_COUNTRY_SLUGS = new Set(
  hukoomiEmbassies
    .filter((item) => item.slug === "kosovo" || item.slug === "palestine")
    .map((item) => item.slug)
);

export function getHukoomiEmbassyBySlug(slug: string) {
  return hukoomiEmbassies.find((item) => item.slug === slug);
}
