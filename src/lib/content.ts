import type {
  Country as DatabaseCountry,
  VisaType as DatabaseVisaType,
} from "@prisma/client";
import { cache } from "react";

import { databaseOrFallback } from "@/lib/db-guard";
import { isUsableImageUrl, resolveMediaUrl, serviceImageForIndex } from "@/lib/media";
import { prisma } from "@/lib/prisma";
import { excerptFromHtml, stripHtml } from "@/lib/html-text";
import { parseBlogLinks } from "@/lib/blog-links";
import { getBlogPillar, pillarLabel } from "@/lib/blog-categories";
import { DEFAULT_BLOG_PUBLISHER } from "@/lib/blog-publishers";
import { getCountryHeroImage } from "@/lib/country-images";
import {
  allCountries,
  type DirectoryCountry,
  homePreviewCountries,
  menuCountries,
  SOVEREIGN_COUNTRY_SLUGS,
} from "@/lib/countries";
import {
  getHukoomiEmbassyBySlug,
  HUKOOMI_EMBASSY_SLUGS,
  HUKOOMI_EXTRA_COUNTRY_SLUGS,
  hukoomiEmbassies,
} from "@/lib/hukoomi-embassies";
import {
  blogArticles as staticBlogArticles,
  type BlogArticle,
} from "@/data/blog";
import {
  businessHours,
  officeLocations,
  serviceHighlights,
  siteConfig,
  socialLinks,
  testimonials,
} from "@/data/site";
import {
  successStories as staticSuccessStories,
  type SuccessStory as SuccessStoryContent,
} from "@/data/success-stories";
import { getBusinessService } from "@/data/business-services";
import {
  getVisaCategory as getStaticVisaCategory,
  visaCategories as staticVisaCategories,
  type VisaCategory,
} from "@/data/visa-types";


function stringArray(value: unknown): string[] {
  return Array.isArray(value)
    ? value.filter((item): item is string => typeof item === "string")
    : [];
}

function faqArray(value: unknown): Array<{ question: string; answer: string }> {
  if (!Array.isArray(value)) return [];
  return value.flatMap((item) => {
    if (
      typeof item === "object" &&
      item !== null &&
      "question" in item &&
      "answer" in item &&
      typeof item.question === "string" &&
      typeof item.answer === "string"
    ) {
      return [{ question: item.question, answer: item.answer }];
    }
    return [];
  });
}

function processStepArray(
  value: unknown
): Array<{ title: string; description: string }> {
  if (!Array.isArray(value)) return [];
  return value.flatMap((item) => {
    if (
      typeof item === "object" &&
      item !== null &&
      "title" in item &&
      "description" in item &&
      typeof item.title === "string" &&
      typeof item.description === "string"
    ) {
      return [{ title: item.title, description: item.description }];
    }
    return [];
  });
}

function flagFromCode(code: string) {
  return code
    .toUpperCase()
    .split("")
    .map((char) => String.fromCodePoint(127397 + char.charCodeAt(0)))
    .join("");
}

export type PageContentData = {
  eyebrow: string;
  title: string;
  description: string;
  heroImage: string;
  heroAlt: string;
};

export const getPageContent = cache(
  async (slug: string, fallback: PageContentData): Promise<PageContentData> => {
    return databaseOrFallback(
      async () => {
        const page = await prisma.pageContent.findUnique({ where: { slug } });

        if (!page || !page.isPublished) {
          return fallback;
        }

        return {
          eyebrow: page.eyebrow,
          title: page.title,
          description: page.description,
          heroImage: page.heroImage ?? fallback.heroImage,
          heroAlt: page.heroAlt ?? fallback.heroAlt,
        };
      },
      fallback
    );
  }
);

export const getSiteSetting = cache(
  async (key: string, fallback: unknown): Promise<unknown> => {
    return databaseOrFallback(
      async () => {
        const setting = await prisma.siteSetting.findUnique({ where: { key } });
        return setting ? setting.value : fallback;
      },
      fallback
    );
  }
) as <T>(key: string, fallback: T) => Promise<T>;

export const getGlobalContent = cache(async () => {
  const fallback = {
    siteConfig,
    businessHours,
    socialLinks,
    officeLocations,
  };

  return databaseOrFallback(
    async () => {
      const [settings, offices] = await Promise.all([
        prisma.siteSetting.findMany({
          where: {
            key: { in: ["siteConfig", "businessHours", "socialLinks"] },
          },
        }),
        prisma.officeLocation.findMany({ orderBy: { order: "asc" } }),
      ]);
      const values = new Map(settings.map((setting) => [setting.key, setting.value]));

      return {
        siteConfig: (values.get("siteConfig") ?? siteConfig) as typeof siteConfig,
        businessHours: (values.get("businessHours") ??
          businessHours) as typeof businessHours,
        socialLinks: (values.get("socialLinks") ?? socialLinks) as typeof socialLinks,
        officeLocations:
          offices.length > 0
            ? offices.map((office) => {
                const fallbackOffice =
                  officeLocations.find(
                    (item) =>
                      item.city.toLowerCase() === office.city.toLowerCase()
                  ) ?? officeLocations[0];

                return {
                  city: office.city,
                  country: office.country,
                  area: office.area ?? "",
                  address: office.address,
                  phone: office.phone ?? "",
                  mapsUrl: office.mapUrl ?? fallbackOffice?.mapsUrl ?? "",
                  mapsEmbedUrl:
                    fallbackOffice?.mapsEmbedUrl ?? siteConfig.mapsEmbedUrl,
                };
              })
            : officeLocations,
      };
    },
    fallback
  );
});

function mapVisaType(record: DatabaseVisaType): VisaCategory {
  return {
    slug: record.slug,
    title: record.name,
    summary: record.summary ?? record.description,
    description: record.description,
    icon: record.icon ?? "BadgeCheck",
    image:
      record.image ??
      "https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=1400&q=85",
    highlights: stringArray(record.highlights),
    documents: stringArray(record.documents),
    process: stringArray(record.process),
  };
}

export const getVisaTypes = cache(async (): Promise<VisaCategory[]> => {
  return databaseOrFallback(
    async () => {
      const records = await prisma.visaType.findMany({
        where: { isActive: true },
        orderBy: { order: "asc" },
      });
      return records.length > 0 ? records.map(mapVisaType) : staticVisaCategories;
    },
    staticVisaCategories
  );
});

export async function getVisaType(slug: string): Promise<VisaCategory | undefined> {
  return databaseOrFallback(
    async () => {
      const record = await prisma.visaType.findUnique({ where: { slug } });
      return record && record.isActive ? mapVisaType(record) : getStaticVisaCategory(slug);
    },
    getStaticVisaCategory(slug)
  );
}

export type ServiceContent = {
  title: string;
  slug: string;
  description: string;
  image: string;
};

export const getServices = cache(async (): Promise<ServiceContent[]> => {
  const fallback = serviceHighlights.map((service, index) => ({
    title: service.title,
    slug: service.title.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
    description: service.description,
    image: serviceImageForIndex(index),
  }));

  return databaseOrFallback(
    async () => {
      const records = await prisma.service.findMany({
        where: { isActive: true },
        orderBy: { order: "asc" },
      });
      return records.length > 0
        ? records.map((service, index) => ({
            title: service.title,
            slug: service.slug,
            description: service.shortDesc,
            image: serviceImageForIndex(index, service.image),
          }))
        : fallback;
    },
    fallback
  );
});

function mapCountry(country: DatabaseCountry): DirectoryCountry {
  const code = country.isoCode ?? "XX";
  const hero = getCountryHeroImage(
    country.name,
    country.slug,
    country.region ?? "Other",
    country.capital ?? "Not listed"
  );

  return {
    name: country.name,
    slug: country.slug,
    code,
    capital: country.capital ?? "Not listed",
    region: country.region ?? "Other",
    subregion: country.subregion ?? "Global",
    latlng:
      allCountries.find((item) => item.slug === country.slug)?.latlng ?? [0, 0],
    flag: code.length === 2 ? flagFromCode(code) : "🌍",
    flagImage: isUsableImageUrl(country.flagImage)
      ? country.flagImage.trim()
      : `https://flagcdn.com/w160/${(code.length === 2 ? code : "un").toLowerCase()}.png`,
    image: hero.image,
    imageLabel: hero.label,
    overview: country.overview,
    visaRequirements: country.visaRequirements,
    documentsRequired: stringArray(country.documentsRequired),
    processingTime: country.processingTime ?? undefined,
    faqs: faqArray(country.faqs),
    processSteps: processStepArray(country.processSteps),
  };
}

const KEEP_COUNTRY_SLUGS = new Set([
  ...SOVEREIGN_COUNTRY_SLUGS,
  ...HUKOOMI_EMBASSY_SLUGS,
]);

function isAllowedCountrySlug(slug: string) {
  return SOVEREIGN_COUNTRY_SLUGS.has(slug) || HUKOOMI_EMBASSY_SLUGS.has(slug);
}

function mapExtraEmbassyCountry(slug: string): DirectoryCountry | undefined {
  const entry = getHukoomiEmbassyBySlug(slug);
  if (!entry || !HUKOOMI_EXTRA_COUNTRY_SLUGS.has(slug)) return undefined;
  const code = slug === "kosovo" ? "xk" : "ps";
  return {
    name: entry.countryName,
    slug,
    code: code.toUpperCase(),
    capital: slug === "kosovo" ? "Pristina" : "Ramallah",
    region: slug === "kosovo" ? "Europe" : "Asia",
    subregion: slug === "kosovo" ? "Southeast Europe" : "Western Asia",
    latlng: slug === "kosovo" ? [42.67, 21.17] : [31.9, 35.2],
    flag: "",
    flagImage: `https://flagcdn.com/w160/${code}.png`,
    image: `https://flagcdn.com/w1280/${code}.jpg`,
    imageLabel: `${entry.countryName} diplomatic mission`,
  };
}

export const getCountries = cache(async (): Promise<DirectoryCountry[]> => {
  return databaseOrFallback(
    async () => {
      const records = await prisma.country.findMany({ orderBy: { order: "asc" } });
      const mapped = records.map(mapCountry).filter((country) =>
        SOVEREIGN_COUNTRY_SLUGS.has(country.slug)
      );
      return mapped.length > 0 ? mapped : allCountries;
    },
    allCountries
  );
});

export type EmbassyDirectoryItem = DirectoryCountry & {
  embassyAddress?: string;
  embassyPhone?: string;
  embassyEmail?: string;
  embassyWebsite?: string;
};

export async function getEmbassyDirectory(): Promise<EmbassyDirectoryItem[]> {
  const fallback: EmbassyDirectoryItem[] = hukoomiEmbassies
    .flatMap((entry) => {
      const country =
        allCountries.find((item) => item.slug === entry.slug) ||
        mapExtraEmbassyCountry(entry.slug);
      if (!country) return [];
      return [
        {
          ...country,
          embassyAddress: entry.address,
          embassyPhone: entry.phone,
          embassyEmail: entry.email,
          embassyWebsite: entry.website,
        },
      ];
    })
    .sort((a, b) => a.name.localeCompare(b.name));

  return databaseOrFallback(async () => {
    const records = await prisma.embassy.findMany({
      include: { country: true },
      orderBy: { country: { name: "asc" } },
    });

    if (records.length === 0) return fallback;

    return records.map((embassy) => {
      const mapped = mapCountry(embassy.country);
      return {
        ...mapped,
        embassyAddress: embassy.address,
        embassyPhone: embassy.phone ?? undefined,
        embassyEmail: embassy.email ?? undefined,
        embassyWebsite: embassy.website ?? undefined,
      };
    });
  }, fallback);
}

export async function getCountry(
  slug: string
): Promise<DirectoryCountry | undefined> {
  if (!isAllowedCountrySlug(slug)) {
    return undefined;
  }
  const fallback =
    allCountries.find((country) => country.slug === slug) ||
    mapExtraEmbassyCountry(slug);
  return databaseOrFallback(
    async () => {
      const record = await prisma.country.findUnique({ where: { slug } });
      return record ? mapCountry(record) : fallback;
    },
    fallback
  );
}

/** Remove territories left from older ~250-country seeds (keeps UN/sovereign + Hukoomi embassy extras). */
export async function pruneNonSovereignCountries() {
  return databaseOrFallback(async () => {
    const result = await prisma.country.deleteMany({
      where: {
        slug: { notIn: Array.from(KEEP_COUNTRY_SLUGS) },
      },
    });
    return result.count;
  }, 0);
}

export const getPopularCountries = cache(async (limit?: number) => {
  const fallback = limit ? menuCountries.slice(0, limit) : menuCountries;
  return databaseOrFallback(
    async () => {
      const records = await prisma.country.findMany({
        where: { isPopular: true },
        orderBy: { order: "asc" },
        ...(limit ? { take: limit } : {}),
      });
      return records.length > 0 ? records.map(mapCountry) : fallback;
    },
    fallback
  );
});

export const getHomeCountries = cache(async () => {
  return getPopularCountries(homePreviewCountries.length);
});

export type EmbassyContent = {
  name: string;
  address: string;
  phone?: string;
  email?: string;
  website?: string;
  mapUrl?: string;
  workingHours?: string;
  hours: string[];
  services: string[];
  consularInfo: string[];
};

export async function getEmbassy(countrySlug: string): Promise<EmbassyContent | null> {
  const hukoomi = getHukoomiEmbassyBySlug(countrySlug);
  const fallback: EmbassyContent | null = hukoomi
    ? {
        name: `Embassy of ${hukoomi.countryName} in Qatar`,
        address: hukoomi.address || "Address not listed on Hukoomi",
        phone: hukoomi.phone || undefined,
        email: hukoomi.email || undefined,
        website: hukoomi.website || undefined,
        mapUrl: hukoomi.mapUrl || undefined,
        workingHours:
          hukoomi.workingHours ||
          "Confirm opening hours with the mission before visiting",
        hours: hukoomi.hours || [],
        services: [
          "Consular and citizen services",
          "Visa and travel document guidance",
          "Official mission contact support",
        ],
        consularInfo: [
          "Source: Hukoomi Qatar government directory.",
          "Contact the mission before visiting and confirm appointment requirements.",
        ],
      }
    : null;

  return databaseOrFallback(
    async () => {
      const embassy = await prisma.embassy.findFirst({
        where: { country: { slug: countrySlug } },
      });
      if (!embassy) return fallback;

      return {
        name: embassy.name,
        address: embassy.address,
        phone: embassy.phone ?? undefined,
        email: embassy.email ?? undefined,
        website: embassy.website ?? undefined,
        mapUrl: embassy.mapUrl ?? undefined,
        workingHours: embassy.workingHours ?? undefined,
        hours: stringArray(embassy.hours),
        services: stringArray(embassy.services),
        consularInfo: stringArray(embassy.consularInfo),
      };
    },
    fallback
  );
}

export type TestimonialContent = {
  name: string;
  role: string;
  quote: string;
  image: string;
  rating?: number;
  pillar?: string;
};

export const getTestimonials = cache(
  async (pillar?: "visa" | "business" | "general"): Promise<TestimonialContent[]> => {
    return databaseOrFallback(
      async () => {
        const records = await prisma.testimonial.findMany({
          where: {
            isPublished: true,
            ...(pillar
              ? {
                  OR: [{ pillar }, { pillar: "general" }],
                }
              : {}),
          },
          orderBy: { createdAt: "desc" },
        });
        if (records.length === 0) {
          return testimonials.map((item) => ({
            ...item,
            rating: 5,
            pillar: "general",
          }));
        }
        return records.map((testimonial) => ({
          name: testimonial.clientName,
          role: testimonial.role ?? "Client",
          quote: testimonial.message,
          image: testimonial.clientImage ?? "",
          rating: testimonial.rating,
          pillar: testimonial.pillar,
        }));
      },
      testimonials.map((item) => ({
        ...item,
        rating: 5,
        pillar: "general" as const,
      }))
    );
  }
);

export const getSuccessStories = cache(
  async (
    options?:
      | "visa"
      | "business"
      | {
          pillar?: "visa" | "business";
          countrySlug?: string;
          serviceSlug?: string;
        }
  ): Promise<SuccessStoryContent[]> => {
    const opts =
      typeof options === "string" ? { pillar: options } : (options ?? {});
    const { pillar, countrySlug, serviceSlug } = opts;

    const filterStatic = (list: SuccessStoryContent[]) => {
      let next = list;
      if (pillar) {
        next = next.filter((story) => (story.pillar ?? "visa") === pillar);
      }
      if (countrySlug) {
        next = next.filter((story) => story.countrySlug === countrySlug);
      }
      if (serviceSlug) {
        next = next.filter((story) => story.serviceSlug === serviceSlug);
      }
      return next;
    };

    return databaseOrFallback(
      async () => {
        const records = await prisma.successStory.findMany({
          where: {
            isPublished: true,
            ...(pillar ? { pillar } : {}),
            ...(countrySlug
              ? { country: { slug: countrySlug } }
              : {}),
            ...(serviceSlug ? { serviceSlug } : {}),
          },
          include: {
            country: {
              select: {
                name: true,
                slug: true,
                isoCode: true,
                flagImage: true,
              },
            },
          },
          orderBy: { createdAt: "desc" },
        });

        if (records.length === 0) {
          return filterStatic(staticSuccessStories);
        }

        return records.map((story): SuccessStoryContent => {
          const storyPillar =
            story.pillar === "business" ? "business" : "visa";
          const country = story.country;
          const service = story.serviceSlug
            ? getBusinessService(story.serviceSlug)
            : undefined;
          const fallback = staticSuccessStories.find((item) =>
            country
              ? item.countrySlug === country.slug
              : item.serviceSlug === story.serviceSlug
          );
          const code = country?.isoCode?.toLowerCase();

          return {
            name: story.clientName,
            destination: country?.name ?? service?.title ?? "Qatar",
            countrySlug: country?.slug,
            serviceSlug: country ? undefined : service?.slug,
            flag: country?.isoCode
              ? flagFromCode(country.isoCode)
              : (fallback?.flag ?? "🇶🇦"),
            flagImage: country
              ? country.flagImage ||
                (code
                  ? `https://flagcdn.com/w80/${code}.png`
                  : "https://flagcdn.com/w80/un.png")
              : "https://flagcdn.com/w80/qa.png",
            visaType: story.visaType,
            title: story.title,
            story: story.story,
            image: story.image ?? fallback?.image ?? "",
            pillar: storyPillar as "visa" | "business",
            badgeLabel:
              story.badgeLabel ||
              (storyPillar === "business"
                ? "Setup complete"
                : "Visa approved"),
          };
        });
      },
      filterStatic(staticSuccessStories)
    );
  }
);
export type BlogCardContent = BlogArticle;

function mapBlogPost(
  post: {
    title: string;
    h1?: string | null;
    slug: string;
    content: string;
    coverImage: string | null;
    tags: string[];
    links?: unknown;
    metaTitle?: string | null;
    metaDesc?: string | null;
    publishedAt: Date | null;
    publishedBy?: string | null;
    createdAt: Date;
    category: { name: string } | null;
  },
  fallback: BlogArticle[]
): BlogArticle {
  const matched = fallback.find((article) => article.slug === post.slug);
  const regionTag = post.tags.find(
    (tag) =>
      !["visa", "qatar", "guidance", "news", "blog"].includes(tag.toLowerCase())
  );

  const rawContent = post.content?.trim() ?? "";
  const contentLooksThin = stripHtml(rawContent).length < 400;

  const rawCategory = post.category?.name ?? matched?.category ?? "Visa Blog";
  const pillar = getBlogPillar(rawCategory);
  const category = pillar ? pillarLabel(pillar) : rawCategory;
  const cover = post.coverImage?.trim() || null;

  return {
    title: post.title,
    h1: post.h1?.trim() || null,
    slug: post.slug,
    category,
    excerpt:
      post.metaDesc?.trim() || matched?.excerpt || excerptFromHtml(post.content),
    // Admin cover is optional — never inject default / static fallback images
    image: cover ? resolveMediaUrl(cover, cover) : null,
    region: regionTag ?? matched?.region ?? "Global",
    // Full timestamp — formatted in Qatar time so late-night posts keep the right day.
    publishedAt: (post.publishedAt ?? post.createdAt).toISOString(),
    publishedBy: post.publishedBy || DEFAULT_BLOG_PUBLISHER,
    metaTitle: post.metaTitle?.trim() || null,
    metaDesc: post.metaDesc?.trim() || null,
    content: contentLooksThin ? (matched?.content ?? rawContent) : rawContent,
    takeaways: matched?.takeaways,
    links: (() => {
      const saved = parseBlogLinks(post.links);
      return saved.length ? saved : matched?.links;
    })(),
  };
}

export const getBlogPosts = cache(async (): Promise<BlogArticle[]> => {
  return databaseOrFallback(
    async () => {
      const posts = await prisma.blogPost.findMany({
        where: { isPublished: true },
        select: {
          title: true,
          h1: true,
          slug: true,
          coverImage: true,
          tags: true,
          links: true,
          metaTitle: true,
          metaDesc: true,
          publishedAt: true,
          publishedBy: true,
          createdAt: true,
          content: true,
          category: { select: { name: true } },
        },
        orderBy: { publishedAt: "desc" },
      });
      // Only published CMS posts — never inject bundled/static demo articles.
      return posts.map((post) => mapBlogPost(post, staticBlogArticles));
    },
    [],
    { skipIfCoolingDown: false, isolateFailure: true, timeoutMs: 12_000 }
  );
});

export const getBlogPost = cache(async (slug: string): Promise<BlogArticle | null> => {
  return databaseOrFallback(
    async () => {
      const post = await prisma.blogPost.findFirst({
        where: { slug, isPublished: true },
        include: { category: true },
      });
      if (!post) return null;
      return mapBlogPost(post, staticBlogArticles);
    },
    null,
    { skipIfCoolingDown: false, isolateFailure: true, timeoutMs: 12_000 }
  );
});


