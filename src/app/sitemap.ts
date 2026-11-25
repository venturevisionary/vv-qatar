import type { MetadataRoute } from "next";

import { legalDocumentsNav } from "@/data/legal";
import { getAllBusinessServiceSlugs } from "@/data/business-services";
import { getSiteUrl } from "@/lib/site-url";
import {
  getBlogPosts,
  getCountries,
  getEmbassyDirectory,
  getVisaTypes,
} from "@/lib/content";

const siteUrl = getSiteUrl();

function url(path: string) {
  return `${siteUrl}${path.startsWith("/") ? path : `/${path}`}`;
}

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { path: "/", changeFrequency: "weekly" as const, priority: 1 },
    { path: "/about", changeFrequency: "monthly" as const, priority: 0.8 },
    { path: "/services", changeFrequency: "monthly" as const, priority: 0.8 },
    { path: "/business-launch", changeFrequency: "monthly" as const, priority: 0.8 },
    { path: "/visa-types", changeFrequency: "weekly" as const, priority: 0.9 },
    { path: "/countries", changeFrequency: "weekly" as const, priority: 0.9 },
    { path: "/embassies", changeFrequency: "weekly" as const, priority: 0.7 },
    { path: "/blog", changeFrequency: "weekly" as const, priority: 0.8 },
    { path: "/eligibility", changeFrequency: "monthly" as const, priority: 0.9 },
    { path: "/contact", changeFrequency: "monthly" as const, priority: 0.8 },
    { path: "/career", changeFrequency: "monthly" as const, priority: 0.5 },
    ...legalDocumentsNav.map((item) => ({
      path: item.path,
      changeFrequency: "yearly" as const,
      priority: 0.3,
    })),
  ].map((item) => ({
    url: url(item.path),
    lastModified: now,
    changeFrequency: item.changeFrequency,
    priority: item.priority,
  }));

  const [posts, countries, visaTypes, embassies] = await Promise.all([
    getBlogPosts(),
    getCountries(),
    getVisaTypes(),
    getEmbassyDirectory(),
  ]);

  const blogRoutes: MetadataRoute.Sitemap = posts.map((post) => ({
    url: url(`/blog/${post.slug}`),
    lastModified: post.publishedAt ? new Date(post.publishedAt) : now,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const countryRoutes: MetadataRoute.Sitemap = countries.map((country) => ({
    url: url(`/countries/${country.slug}`),
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  const visaRoutes: MetadataRoute.Sitemap = visaTypes.map((visa) => ({
    url: url(`/visa-types/${visa.slug}`),
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const embassyRoutes: MetadataRoute.Sitemap = embassies.map((embassy) => ({
    url: url(`/embassies/${embassy.slug}`),
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.5,
  }));

  const businessServiceRoutes: MetadataRoute.Sitemap =
    getAllBusinessServiceSlugs().map((slug) => ({
      url: url(`/services/${slug}`),
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    }));

  return [
    ...staticRoutes,
    ...visaRoutes,
    ...businessServiceRoutes,
    ...countryRoutes,
    ...blogRoutes,
    ...embassyRoutes,
  ];
}
