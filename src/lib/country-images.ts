import countryLandmarks from "@/data/country-landmarks.json";
import { featuredCountryShowcase } from "@/data/site";

type HeroMeta = {
  image: string;
  label: string;
};

const LANDMARKS_BY_SLUG = countryLandmarks as Record<string, HeroMeta>;

const REGION_IMAGES: Record<string, string[]> = {
  Africa: [
    "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1484318571209-661cf29a69c3?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?auto=format&fit=crop&w=1200&q=80",
  ],
  Americas: [
    "https://images.unsplash.com/photo-1485738422979-f5c462d49f74?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1503614472-8c93d56e92ce?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&q=80",
  ],
  Asia: [
    "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1528183429752-a97d0bf99b5a?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1508804185872-d7badad00f7d?auto=format&fit=crop&w=1200&q=80",
  ],
  Europe: [
    "https://images.unsplash.com/photo-1467269204594-9661b134dd2b?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1541849546-216549ae216d?auto=format&fit=crop&w=1200&q=80",
  ],
  Oceania: [
    "https://images.unsplash.com/photo-1507699622108-4be3abd695ad?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1523482580672-f109ba8cb9be?auto=format&fit=crop&w=1200&q=80",
  ],
  Antarctic: [
    "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1200&q=80",
  ],
  Other: [
    "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=1200&q=80",
  ],
};

const KNOWN_BY_NAME: Record<string, HeroMeta> = Object.fromEntries(
  featuredCountryShowcase.map((item) => [
    item.name.toLowerCase(),
    { image: item.image, label: item.place },
  ])
);

KNOWN_BY_NAME["united arab emirates"] = {
  image:
    "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&q=80",
  label: "Dubai Skyline",
};

const EXTRA_KNOWN: Record<string, HeroMeta> = {
  "united-kingdom": {
    image:
      "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=1200&q=80",
    label: "London Landmarks",
  },
  canada: {
    image:
      "https://images.unsplash.com/photo-1503614472-8c93d56e92ce?auto=format&fit=crop&w=1200&q=80",
    label: "Canadian Rockies",
  },
  australia: {
    image:
      "https://images.unsplash.com/photo-1523482580672-f109ba8cb9be?auto=format&fit=crop&w=1200&q=80",
    label: "Sydney Harbour",
  },
  "united-states": {
    image:
      "https://images.unsplash.com/photo-1485738422979-f5c462d49f74?auto=format&fit=crop&w=1200&q=80",
    label: "New York Skyline",
  },
  qatar: {
    image:
      "https://images.unsplash.com/photo-1605649487212-47bdab064df7?auto=format&fit=crop&w=1200&q=80",
    label: "Doha Skyline",
  },
  "saudi-arabia": {
    image:
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80",
    label: "Gulf Coast",
  },
  india: {
    image:
      "https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=1200&q=80",
    label: "Taj Mahal Region",
  },
  pakistan: {
    image:
      "https://images.unsplash.com/photo-1587474260584-136574528ed5?auto=format&fit=crop&w=1200&q=80",
    label: "Lahore & Heritage",
  },
  turkey: {
    image:
      "https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?auto=format&fit=crop&w=1200&q=80",
    label: "Istanbul",
  },
  czechia: {
    image:
      "https://images.unsplash.com/photo-1541849546-216549ae216d?auto=format&fit=crop&w=1200&q=80",
    label: "Prague Skyline",
  },
  algeria: {
    image:
      "https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?auto=format&fit=crop&w=1200&q=80",
    label: "Algiers",
  },
  ethiopia: {
    image:
      "https://images.unsplash.com/photo-1555881400-74d7acaacd8b?auto=format&fit=crop&w=1200&q=80",
    label: "Addis Ababa",
  },
  eswatini: {
    image:
      "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?auto=format&fit=crop&w=1200&q=80",
    label: "Lobamba",
  },
  oman: {
    image:
      "https://images.unsplash.com/photo-1578662996442-48f60103fc96?auto=format&fit=crop&w=1200&q=80",
    label: "Sultan Qaboos Mosque",
  },
};

const RETIRED_UNSPLASH_IDS = [
  "1523805006766",
  "1524492412937",
  "1577083552431",
  "1580418827493",
  "1591604120669",
  "1551524164",
];

export function isRetiredCountryImage(url: string | null | undefined) {
  if (!url) return false;
  return RETIRED_UNSPLASH_IDS.some((id) => url.includes(id));
}

/** Wikimedia blocks parallel fetches from Next.js image optimizer (429). */
export function isWikimediaImage(url: string) {
  return url.includes("upload.wikimedia.org");
}

function hashSlug(slug: string) {
  let hash = 0;
  for (let index = 0; index < slug.length; index += 1) {
    hash = (hash + slug.charCodeAt(index) * (index + 1)) % 1000;
  }
  return hash;
}

export function getCountryHeroImage(
  name: string,
  slug: string,
  region: string,
  capital: string
): HeroMeta {
  const byLandmark = LANDMARKS_BY_SLUG[slug];
  if (byLandmark) {
    return byLandmark;
  }

  const bySlug = EXTRA_KNOWN[slug];
  if (bySlug) {
    return bySlug;
  }

  const byName = KNOWN_BY_NAME[name.toLowerCase()];
  if (byName) {
    return byName;
  }

  const pool = REGION_IMAGES[region] ?? REGION_IMAGES.Other;
  const image = pool[hashSlug(slug) % pool.length];

  return {
    image,
    label: capital !== "Not listed" ? capital : region,
  };
}
