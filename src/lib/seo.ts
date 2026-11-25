import type { Metadata } from "next";

import { siteConfig } from "@/data/site";

const BRAND = siteConfig.name;

/** Relative path → absolute via root `metadataBase` (https://www.vvqatar.com). */
export function canonicalPath(path: string) {
  if (!path || path === "/") return "/";
  const [pathname, query] = path.split("?");
  const normalized = pathname.endsWith("/") ? pathname.slice(0, -1) : pathname;
  return query ? `${normalized}?${query}` : normalized;
}

/** Attach a canonical URL without replacing the rest of a page's metadata. */
export function withCanonical(path: string, metadata: Metadata = {}): Metadata {
  return {
    ...metadata,
    alternates: {
      ...metadata.alternates,
      canonical: canonicalPath(path),
    },
  };
}

/** Drop a trailing brand suffix so the root title template adds it once. */
export function stripBrandSuffix(title: string) {
  return softenCopy(title)
    .replace(new RegExp(`\\s*[|–-]\\s*${BRAND}\\s*$`, "i"), "")
    .trim();
}

/** Em dashes read as machine-written and are not needed in visible copy. */
export function softenCopy(value: string) {
  return value
    .replace(/\s*—\s*/g, ", ")
    .replace(/\s+,/g, ",")
    .replace(/,\s*,/g, ",")
    .replace(/\s{2,}/g, " ")
    .trim();
}

type PageSeoInput = {
  title: string;
  description: string;
  path: string;
  image?: string | null;
  type?: "website" | "article";
  noIndex?: boolean;
  publishedTime?: string;
  /** Skip the root `| Brand` template. Used when the title is already the full SERP title. */
  absoluteTitle?: boolean;
};

export function pageMetadata({
  title,
  description,
  path,
  image,
  type = "website",
  noIndex = false,
  publishedTime,
  absoluteTitle = false,
}: PageSeoInput): Metadata {
  const cleanTitle = stripBrandSuffix(title) || title;
  const cleanDescription = softenCopy(description).slice(0, 165);
  const canonical = canonicalPath(path.startsWith("/") ? path : `/${path}`);
  const imageUrl = image || "/og.png";

  return {
    title: absoluteTitle ? { absolute: cleanTitle } : cleanTitle,
    description: cleanDescription,
    alternates: { canonical },
    openGraph: {
      type,
      url: canonical,
      title: cleanTitle,
      description: cleanDescription,
      siteName: BRAND,
      locale: "en_GB",
      images: [{ url: imageUrl, width: 1200, height: 630, alt: cleanTitle }],
      ...(type === "article" && publishedTime ? { publishedTime } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: cleanTitle,
      description: cleanDescription,
      images: [imageUrl],
    },
    robots: noIndex
      ? { index: false, follow: false }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
            "max-video-preview": -1,
          },
        },
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  const origin = siteConfig.website.replace(/\/$/, "");
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: softenCopy(item.name),
      item: `${origin}${item.path === "/" ? "" : item.path}`,
    })),
  };
}

export function faqJsonLd(items: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: softenCopy(item.question),
      acceptedAnswer: {
        "@type": "Answer",
        text: softenCopy(item.answer),
      },
    })),
  };
}

export function articleJsonLd(input: {
  title: string;
  description: string;
  path: string;
  image?: string | null;
  publishedAt?: string | null;
}) {
  const origin = siteConfig.website.replace(/\/$/, "");
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: softenCopy(input.title),
    description: softenCopy(input.description),
    mainEntityOfPage: `${origin}${input.path}`,
    image: input.image ? [input.image] : [`${origin}/og.png`],
    datePublished: input.publishedAt || undefined,
    dateModified: input.publishedAt || undefined,
    author: {
      "@type": "Organization",
      name: BRAND,
      url: origin,
    },
    publisher: {
      "@type": "Organization",
      name: BRAND,
      logo: {
        "@type": "ImageObject",
        url: `${origin}/brand-logo.png`,
      },
    },
    inLanguage: "en",
  };
}

export function siteGraphJsonLd(sameAs: string[]) {
  const origin = siteConfig.website.replace(/\/$/, "");
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["ProfessionalService", "Organization"],
        "@id": `${origin}/#organization`,
        name: siteConfig.name,
        url: origin,
        logo: `${origin}/brand-logo.png`,
        image: `${origin}/og.png`,
        description: softenCopy(siteConfig.description),
        email: siteConfig.contactEmail,
        telephone: siteConfig.phoneNumber.replace(/\s+/g, ""),
        address: {
          "@type": "PostalAddress",
          streetAddress: "Rawdat Al Khail",
          addressLocality: "Doha",
          addressCountry: "QA",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: siteConfig.mapLat,
          longitude: siteConfig.mapLng,
        },
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Saturday", "Sunday", "Monday", "Tuesday", "Wednesday", "Thursday"],
            opens: "08:00",
            closes: "20:00",
          },
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: "Friday",
            opens: "17:00",
            closes: "23:00",
          },
        ],
        areaServed: { "@type": "Country", name: "Qatar" },
        sameAs,
      },
      {
        "@type": "WebSite",
        "@id": `${origin}/#website`,
        url: origin,
        name: siteConfig.name,
        inLanguage: "en",
        publisher: { "@id": `${origin}/#organization` },
      },
    ],
  };
}
