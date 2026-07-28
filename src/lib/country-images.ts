import { featuredCountryShowcase } from "@/data/site";

type HeroMeta = {
  image: string;
  label: string;
};

const REGION_IMAGES: Record<string, string[]> = {
  Africa: [
    "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1484318571209-661cf29a69c3?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1523805006766-4480b8908744?auto=format&fit=crop&w=1200&q=80",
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
    "https://images.unsplash.com/photo-1551524164-6cf77f5d4a8d?auto=format&fit=crop&w=1200&q=80",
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
      "https://images.unsplash.com/photo-1580418827493-f2b062c0a640?auto=format&fit=crop&w=1200&q=80",
    label: "Doha Skyline",
  },
  "saudi-arabia": {
    image:
      "https://images.unsplash.com/photo-1591604120669-179f9a563b0f?auto=format&fit=crop&w=1200&q=80",
    label: "Riyadh",
  },
  india: {
    image:
      "https://images.unsplash.com/photo-1524492412937-28028a867e4e?auto=format&fit=crop&w=1200&q=80",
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
};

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
