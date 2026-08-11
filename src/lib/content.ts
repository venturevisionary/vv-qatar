import type {
  Country as DatabaseCountry,
  VisaType as DatabaseVisaType,
} from "@prisma/client";

import { prisma } from "@/lib/prisma";
import { excerptFromHtml, stripHtml } from "@/lib/html-text";
import {
  allCountries,
  type DirectoryCountry,
  homePreviewCountries,
  menuCountries,
  SOVEREIGN_COUNTRY_SLUGS,
} from "@/lib/countries";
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
import {
  getVisaCategory as getStaticVisaCategory,
  visaCategories as staticVisaCategories,
  type VisaCategory,
} from "@/data/visa-types";

let databaseUnavailableUntil = 0;

async function databaseOrFallback<T>(
  query: () => Promise<T>,
  fallback: T
): Promise<T> {
  if (Date.now() < databaseUnavailableUntil) {
    return fallback;
  }

  try {
    return await query();
  } catch (error) {
    const shouldLog = Date.now() >= databaseUnavailableUntil;
    databaseUnavailableUntil = Date.now() + 30_000;
    if (shouldLog) {
      console.warn(
        "Database content is unavailable; using bundled fallback content.",
        error instanceof Error ? error.message : error
      );
    }
    return fallback;
  }
}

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

export async function getPageContent(
  slug: string,
  fallback: PageContentData
): Promise<PageContentData> {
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

export async function getSiteSetting<T>(key: string, fallback: T): Promise<T> {
  return databaseOrFallback(
    async () => {
      const setting = await prisma.siteSetting.findUnique({ where: { key } });
      return setting ? (setting.value as T) : fallback;
    },
    fallback
  );
}

export async function getGlobalContent() {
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
}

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

export async function getVisaTypes(): Promise<VisaCategory[]> {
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
}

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

export async function getServices(): Promise<ServiceContent[]> {
  const fallback = serviceHighlights.map((service, index) => ({
    title: service.title,
    slug: service.title.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
    description: service.description,
    image:
      staticVisaCategories[index % staticVisaCategories.length]?.image ??
      staticVisaCategories[0].image,
  }));

  return databaseOrFallback(
    async () => {
      const records = await prisma.service.findMany({
        where: { isActive: true },
        orderBy: { order: "asc" },
      });
      return records.length > 0
        ? records.map((service) => ({
            title: service.title,
            slug: service.slug,
            description: service.shortDesc,
            image: service.image ?? fallback[0].image,
          }))
        : fallback;
    },
    fallback
  );
}

function mapCountry(country: DatabaseCountry): DirectoryCountry {
  const code = country.isoCode ?? "XX";
  return {
    name: country.name,
    slug: country.slug,
    code,
    capital: country.capital ?? "Not listed",
    region: country.region ?? "Other",
    subregion: country.subregion ?? "Global",
    flag: code.length === 2 ? flagFromCode(code) : "🌍",
    flagImage: country.flagImage ?? "https://flagcdn.com/w80/un.png",
    image:
      country.heroImage ??
      "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=1400&q=80",
    imageLabel: country.imageLabel ?? country.name,
    overview: country.overview,
    visaRequirements: country.visaRequirements,
    documentsRequired: stringArray(country.documentsRequired),
    processingTime: country.processingTime ?? undefined,
    faqs: faqArray(country.faqs),
    processSteps: processStepArray(country.processSteps),
  };
}

export async function getCountries(): Promise<DirectoryCountry[]> {
  return databaseOrFallback(
    async () => {
      await prisma.country.deleteMany({
        where: {
          slug: { notIn: Array.from(SOVEREIGN_COUNTRY_SLUGS) },
        },
      });
      const records = await prisma.country.findMany({ orderBy: { order: "asc" } });
      const mapped = records.map(mapCountry).filter((country) =>
        SOVEREIGN_COUNTRY_SLUGS.has(country.slug)
      );
      return mapped.length > 0 ? mapped : allCountries;
    },
    allCountries
  );
}

export async function getCountry(
  slug: string
): Promise<DirectoryCountry | undefined> {
  if (!SOVEREIGN_COUNTRY_SLUGS.has(slug)) {
    return undefined;
  }
  const fallback = allCountries.find((country) => country.slug === slug);
  return databaseOrFallback(
    async () => {
      const record = await prisma.country.findUnique({ where: { slug } });
      return record ? mapCountry(record) : fallback;
    },
    fallback
  );
}

/** Remove territories left from older ~250-country seeds (keeps UN/sovereign only). */
export async function pruneNonSovereignCountries() {
  return databaseOrFallback(async () => {
    const result = await prisma.country.deleteMany({
      where: {
        slug: { notIn: Array.from(SOVEREIGN_COUNTRY_SLUGS) },
      },
    });
    return result.count;
  }, 0);
}

export async function getPopularCountries(limit?: number) {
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
}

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
  return databaseOrFallback(
    async () => {
      const embassy = await prisma.embassy.findFirst({
        where: { country: { slug: countrySlug } },
      });
      if (!embassy) return null;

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
    null
  );
}

export async function getTestimonials() {
  return databaseOrFallback(
    async () => {
      const records = await prisma.testimonial.findMany({
        where: { isPublished: true },
        orderBy: { createdAt: "desc" },
      });
      return records.length > 0
        ? records.map((testimonial) => ({
            name: testimonial.clientName,
            role: testimonial.role ?? "Visa Client",
            quote: testimonial.message,
            image: testimonial.clientImage ?? "",
          }))
        : testimonials;
    },
    testimonials
  );
}

export async function getSuccessStories(): Promise<SuccessStoryContent[]> {
  return databaseOrFallback(
    async () => {
      const records = await prisma.successStory.findMany({
        where: { isPublished: true },
        include: {
          country: {
            select: {
              name: true,
              slug: true,
              isoCode: true,
            },
          },
        },
        orderBy: { createdAt: "desc" },
      });

      if (records.length === 0) {
        return staticSuccessStories;
      }

      return records.map((story) => {
        const fallback = staticSuccessStories.find(
          (item) => item.countrySlug === story.country.slug
        );

        return {
          name: story.clientName,
          destination: story.country.name,
          countrySlug: story.country.slug,
          flag: story.country.isoCode
            ? flagFromCode(story.country.isoCode)
            : (fallback?.flag ?? "🌍"),
          visaType: story.visaType,
          title: story.title,
          story: story.story,
          image: story.image ?? fallback?.image ?? "",
        };
      });
    },
    staticSuccessStories
  );
}

export type BlogCardContent = BlogArticle;

function estimateReadTime(content: string) {
  const words = stripHtml(content).split(/\s+/).filter(Boolean).length;
  return `${Math.max(3, Math.ceil(words / 180))} min`;
}

function mapBlogPost(
  post: {
    title: string;
    slug: string;
    content: string;
    coverImage: string | null;
    tags: string[];
    publishedAt: Date | null;
    category: { name: string } | null;
  },
  fallback: BlogArticle[]
): BlogArticle {
  const matched = fallback.find((article) => article.slug === post.slug);
  const regionTag = post.tags.find(
    (tag) =>
      !["visa", "qatar", "guidance", "news", "blog"].includes(tag.toLowerCase())
  );

  return {
    title: post.title,
    slug: post.slug,
    category: post.category?.name ?? matched?.category ?? "Visa Guide",
    excerpt: matched?.excerpt ?? excerptFromHtml(post.content),
    image: post.coverImage ?? matched?.image ?? fallback[0]?.image ?? "",
    region: regionTag ?? matched?.region ?? "Global",
    readTime: matched?.readTime ?? estimateReadTime(post.content),
    publishedAt:
      (post.publishedAt ?? new Date()).toISOString().slice(0, 10) ||
      matched?.publishedAt ||
      new Date().toISOString().slice(0, 10),
  };
}

export async function getBlogPosts(
  fallback: BlogArticle[] = staticBlogArticles
): Promise<BlogArticle[]> {
  return databaseOrFallback(
    async () => {
      const posts = await prisma.blogPost.findMany({
        where: { isPublished: true },
        include: { category: true },
        orderBy: { publishedAt: "desc" },
      });
      return posts.length > 0
        ? posts.map((post) => mapBlogPost(post, fallback))
        : fallback;
    },
    fallback
  );
}

export async function getHomeCountries() {
  return getPopularCountries(homePreviewCountries.length);
}
