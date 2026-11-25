import "dotenv/config";

import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient, type Prisma } from "@prisma/client";
import { hash } from "bcryptjs";
import { Pool } from "pg";

import { digitalMarketingFallback } from "../src/data/digital-marketing";
import { pageHeroes } from "../src/data/page-heroes";
import { blogArticles } from "../src/data/blog";
import { successStories } from "../src/data/success-stories";
import {
  aboutMetrics,
  businessHours,
  faqs,
  heroImages,
  officeLocations,
  premiumFeatures,
  processTimeline,
  reasons,
  serviceHighlights,
  siteConfig,
  socialLinks,
  testimonials,
  trustStats,
} from "../src/data/site";
import { visaCategories } from "../src/data/visa-types";
import {
  allCountries,
  MENU_COUNTRY_SLUGS,
  SOVEREIGN_COUNTRY_SLUGS,
  toSlug,
} from "../src/lib/countries";
import { hukoomiEmbassies } from "../src/lib/hukoomi-embassies";

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error("DATABASE_URL is required to seed the database.");
}

const pool = new Pool({ connectionString });
const prisma = new PrismaClient({ adapter: new PrismaPg(pool) });

function json(value: unknown): Prisma.InputJsonValue {
  return JSON.parse(JSON.stringify(value)) as Prisma.InputJsonValue;
}

async function inBatches<T>(
  items: T[],
  batchSize: number,
  operation: (item: T, index: number) => Promise<unknown>
) {
  for (let start = 0; start < items.length; start += batchSize) {
    const batch = items.slice(start, start + batchSize);
    await Promise.all(batch.map((item, index) => operation(item, start + index)));
  }
}

const pageContent = [
  {
    slug: "home",
    eyebrow: "Qatar-based visa, immigration, and education consultancy",
    title: "Premium visa guidance with a trustworthy digital experience.",
    description:
      "Venture Visionary combines clear visa pathways, professional document support, strong trust signals, and a future-ready eligibility journey.",
    image:
      "https://images.unsplash.com/photo-1509316785289-025f5b846b35?auto=format&fit=crop&w=2200&q=88",
    alt: "Golden desert dunes representing premium travel from Qatar",
  },
  {
    slug: "about",
    eyebrow: "About Us",
    title: "A professional consultancy brand built on trust, clarity, and premium support.",
    description:
      "Venture Visionary supports study, work, visitor, migration, and family pathways with a clear and reassuring client journey.",
    ...pageHeroes.about,
  },
  {
    slug: "services",
    eyebrow: "Visa & Business Consultancy",
    title: "Premium services for global mobility and Qatar business setup.",
    description:
      "From visa pathways to company formation, corporate PRO, HR, IP, and compliance — explore end-to-end consultancy built for entrepreneurs and families in Qatar.",
    ...pageHeroes.services,
  },
  {
    slug: "visa-types",
    eyebrow: "Visa Types",
    title: "Explore the right visa pathway for your next chapter.",
    description:
      "Choose a category to view benefits, document requirements, application steps, and consultation options.",
    ...pageHeroes.visaTypes,
  },
  {
    slug: "countries",
    eyebrow: "Countries",
    title: "Explore visa destinations around the world.",
    description:
      "Search the complete destination directory and open country-specific visa guidance.",
    ...pageHeroes.countries,
  },
  {
    slug: "embassies",
    eyebrow: "Embassies",
    title: "Find embassy information country by country.",
    description:
      "Search the embassy directory and open available mission, contact, and consular details.",
    ...pageHeroes.embassies,
  },
  {
    slug: "contact",
    eyebrow: "Contact",
    title: "Visit us in Rawdat Al Khail or reach our visa experts anytime.",
    description:
      "Call, WhatsApp, email, or visit our Doha office for professional visa consultation.",
    ...pageHeroes.contact,
  },
  {
    slug: "blog",
    eyebrow: "News & Insights",
    title: "International visa briefings for modern travelers.",
    description:
      "Destination strategy, application guidance, and immigration notes from Venture Visionary in Qatar.",
    ...pageHeroes.blog,
  },
  {
    slug: "eligibility",
    eyebrow: "Eligibility Check",
    title: "Discover the visa pathways that fit your profile.",
    description:
      "Share your travel or migration goals to begin a structured eligibility assessment.",
    ...pageHeroes.eligibility,
  },
];

async function main() {
  const adminEmail = process.env.ADMIN_SEED_EMAIL;
  const adminPassword = process.env.ADMIN_SEED_PASSWORD;

  if (adminEmail && adminPassword) {
    await prisma.adminUser.upsert({
      where: { email: adminEmail },
      update: {
        name: "Venture Visionary Admin",
        passwordHash: await hash(adminPassword, 12),
        role: "SUPER_ADMIN",
      },
      create: {
        name: "Venture Visionary Admin",
        email: adminEmail,
        passwordHash: await hash(adminPassword, 12),
        role: "SUPER_ADMIN",
      },
    });
  }

  const settings = {
    siteConfig,
    businessHours,
    socialLinks,
    trustStats,
    reasons,
    premiumFeatures,
    processTimeline,
    faqs,
    aboutMetrics,
    heroImages,
    homeHero: {
      image:
        "https://images.unsplash.com/photo-1509316785289-025f5b846b35?auto=format&fit=crop&w=2200&q=88",
      alt: "Golden desert dunes representing premium travel from Qatar",
    },
  };

  await Promise.all(
    Object.entries(settings).map(([key, value]) =>
      prisma.siteSetting.upsert({
        where: { key },
        update: { value: json(value) },
        create: { key, value: json(value) },
      })
    )
  );

  await Promise.all(
    pageContent.map((page) =>
      prisma.pageContent.upsert({
        where: { slug: page.slug },
        update: {
          eyebrow: page.eyebrow,
          title: page.title,
          description: page.description,
          heroImage: page.image,
          heroAlt: page.alt,
          isPublished: true,
        },
        create: {
          slug: page.slug,
          eyebrow: page.eyebrow,
          title: page.title,
          description: page.description,
          heroImage: page.image,
          heroAlt: page.alt,
          isPublished: true,
        },
      })
    )
  );

  await Promise.all(
    visaCategories.map((category, index) =>
      prisma.visaType.upsert({
        where: { slug: category.slug },
        update: {
          name: category.title,
          icon: category.icon,
          summary: category.summary,
          image: category.image,
          description: category.description,
          requirements: json({ documents: category.documents }),
          highlights: json(category.highlights),
          documents: json(category.documents),
          process: json(category.process),
          order: index,
          isActive: true,
        },
        create: {
          name: category.title,
          slug: category.slug,
          icon: category.icon,
          summary: category.summary,
          image: category.image,
          description: category.description,
          requirements: json({ documents: category.documents }),
          highlights: json(category.highlights),
          documents: json(category.documents),
          process: json(category.process),
          order: index,
          isActive: true,
        },
      })
    )
  );

  await Promise.all(
    serviceHighlights.map((service, index) => {
      const slug = toSlug(service.title);
      const serviceImages = [
        "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=1400&q=85",
        "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1400&q=85",
        "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1400&q=85",
        "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1400&q=85",
        "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1400&q=85",
        "https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=1400&q=85",
      ];
      const image = serviceImages[index % serviceImages.length];

      return prisma.service.upsert({
        where: { slug },
        update: {
          title: service.title,
          icon: "BadgeCheck",
          shortDesc: service.description,
          content: service.description,
          image,
          order: index,
          isActive: true,
        },
        create: {
          title: service.title,
          slug,
          icon: "BadgeCheck",
          shortDesc: service.description,
          content: service.description,
          image,
          order: index,
          isActive: true,
        },
      });
    })
  );

  await inBatches(allCountries, 20, (country, index) =>
    prisma.country.upsert({
      where: { slug: country.slug },
      update: {
        name: country.name,
        isoCode: country.code.length === 2 ? country.code : null,
        capital: country.capital,
        region: country.region,
        subregion: country.subregion,
        flagImage: country.flagImage,
        heroImage: country.image,
        imageLabel: country.imageLabel,
        isPopular: MENU_COUNTRY_SLUGS.includes(
          country.slug as (typeof MENU_COUNTRY_SLUGS)[number]
        ),
        order: index,
      },
      create: {
        name: country.name,
        slug: country.slug,
        isoCode: country.code.length === 2 ? country.code : null,
        capital: country.capital,
        region: country.region,
        subregion: country.subregion,
        flagImage: country.flagImage,
        heroImage: country.image,
        imageLabel: country.imageLabel,
        overview: `${country.name} visa and travel guidance for applicants based in Qatar.`,
        visaRequirements:
          "Visa requirements depend on nationality, travel purpose, and current embassy policy.",
        documentsRequired: json([
          "Valid passport",
          "Qatar ID",
          "Application form",
          "Financial and travel supporting documents",
        ]),
        isPopular: MENU_COUNTRY_SLUGS.includes(
          country.slug as (typeof MENU_COUNTRY_SLUGS)[number]
        ),
        order: index,
      },
    })
  );

  // Drop territories / non-UN entries left from older full ~250 seeds,
  // but keep Hukoomi embassy extras (Kosovo, Palestine).
  const keepCountrySlugs = new Set([
    ...SOVEREIGN_COUNTRY_SLUGS,
    ...hukoomiEmbassies.map((item) => item.slug),
  ]);

  // Ensure Hukoomi-only countries exist for embassy linking
  for (const entry of [
    {
      name: "Kosovo",
      slug: "kosovo",
      code: "XK",
      capital: "Pristina",
      region: "Europe",
      subregion: "Southeast Europe",
    },
    {
      name: "Palestine",
      slug: "palestine",
      code: "PS",
      capital: "Ramallah",
      region: "Asia",
      subregion: "Western Asia",
    },
  ]) {
    await prisma.country.upsert({
      where: { slug: entry.slug },
      update: {
        name: entry.name,
        isoCode: entry.code,
        capital: entry.capital,
        region: entry.region,
        subregion: entry.subregion,
        flagImage: `https://flagcdn.com/w80/${entry.code.toLowerCase()}.png`,
      },
      create: {
        name: entry.name,
        slug: entry.slug,
        isoCode: entry.code,
        capital: entry.capital,
        region: entry.region,
        subregion: entry.subregion,
        flagImage: `https://flagcdn.com/w80/${entry.code.toLowerCase()}.png`,
        heroImage: `https://flagcdn.com/w1280/${entry.code.toLowerCase()}.jpg`,
        imageLabel: `${entry.name} diplomatic mission`,
        overview: `${entry.name} embassy information in Qatar.`,
        visaRequirements:
          "Visa requirements depend on nationality, travel purpose, and current embassy policy.",
        order: 9000,
      },
    });
  }

  await prisma.country.deleteMany({
    where: {
      slug: { notIn: Array.from(keepCountrySlugs) },
    },
  });

  const countries = await prisma.country.findMany({
    select: { id: true, name: true, slug: true },
  });
  const countriesBySlug = new Map(countries.map((country) => [country.slug, country]));

  // Sync embassies from official Hukoomi directory (Qatar)
  await inBatches(hukoomiEmbassies, 20, (entry) => {
    const country = countriesBySlug.get(entry.slug);
    if (!country) return Promise.resolve();

    return prisma.embassy.upsert({
      where: { countryId: country.id },
      update: {
        name: `Embassy of ${entry.countryName} in Qatar`,
        address: entry.address || "Address not listed on Hukoomi",
        phone: entry.phone || null,
        email: entry.email || null,
        website: entry.website || null,
        mapUrl: entry.mapUrl || null,
        workingHours:
          entry.workingHours ||
          "Confirm opening hours with the mission before visiting",
        hours: json(entry.hours || []),
        services: json([
          "Consular and citizen services",
          "Visa and travel document guidance",
          "Official mission contact support",
        ]),
        consularInfo: json([
          "Source: Hukoomi Qatar government directory.",
          "Contact the mission before visiting and confirm appointment requirements.",
        ]),
      },
      create: {
        countryId: country.id,
        name: `Embassy of ${entry.countryName} in Qatar`,
        address: entry.address || "Address not listed on Hukoomi",
        phone: entry.phone || null,
        email: entry.email || null,
        website: entry.website || null,
        mapUrl: entry.mapUrl || null,
        workingHours:
          entry.workingHours ||
          "Confirm opening hours with the mission before visiting",
        hours: json(entry.hours || []),
        services: json([
          "Consular and citizen services",
          "Visa and travel document guidance",
          "Official mission contact support",
        ]),
        consularInfo: json([
          "Source: Hukoomi Qatar government directory.",
          "Contact the mission before visiting and confirm appointment requirements.",
        ]),
      },
    });
  });

  // Remove placeholder embassies that are not on Hukoomi
  await prisma.embassy.deleteMany({
    where: {
      country: {
        slug: { notIn: hukoomiEmbassies.map((item) => item.slug) },
      },
    },
  });

  await Promise.all(
    testimonials.map((testimonial) =>
      prisma.testimonial.upsert({
        where: { id: `seed-${toSlug(testimonial.name)}` },
        update: {
          clientName: testimonial.name,
          clientImage: testimonial.image,
          role: testimonial.role,
          rating: 5,
          message: testimonial.quote,
          isPublished: true,
        },
        create: {
          id: `seed-${toSlug(testimonial.name)}`,
          clientName: testimonial.name,
          clientImage: testimonial.image,
          role: testimonial.role,
          rating: 5,
          message: testimonial.quote,
          isPublished: true,
        },
      })
    )
  );

  await Promise.all(
    successStories.map((story) => {
      const country = story.countrySlug
        ? countriesBySlug.get(story.countrySlug)
        : undefined;
      const serviceSlug = story.serviceSlug ?? null;

      if (!country && !serviceSlug) {
        return Promise.resolve();
      }

      const link = {
        pillar: story.pillar ?? "visa",
        badgeLabel: story.badgeLabel ?? null,
        countryId: country?.id ?? null,
        serviceSlug: country ? null : serviceSlug,
      };

      return prisma.successStory.upsert({
        where: { id: `seed-story-${toSlug(story.name)}` },
        update: {
          clientName: story.name,
          ...link,
          visaType: story.visaType,
          title: story.title,
          story: story.story,
          image: story.image,
          isPublished: true,
        },
        create: {
          id: `seed-story-${toSlug(story.name)}`,
          clientName: story.name,
          ...link,
          visaType: story.visaType,
          title: story.title,
          story: story.story,
          image: story.image,
          isPublished: true,
        },
      });
    })
  );

  await Promise.all(
    officeLocations.map((office, index) =>
      prisma.officeLocation.upsert({
        where: { id: `seed-office-${index + 1}` },
        update: {
          city: office.city,
          country: office.country,
          area: office.area,
          address: office.address,
          mapUrl: office.mapsUrl,
          phone: office.phone,
          email: siteConfig.contactEmail,
          hours: json(businessHours),
          order: index,
        },
        create: {
          id: `seed-office-${index + 1}`,
          city: office.city,
          country: office.country,
          area: office.area,
          address: office.address,
          mapUrl: office.mapsUrl,
          phone: office.phone,
          email: siteConfig.contactEmail,
          hours: json(businessHours),
          order: index,
        },
      })
    )
  );

  const blogCategoriesSeed = [
    { name: "Visa Consultancy", slug: "visa-consultancy" },
    { name: "Business Consultancy", slug: "business-consultancy" },
  ];

  const categories = await Promise.all(
    blogCategoriesSeed.map((category) =>
      prisma.blogCategory.upsert({
        where: { slug: category.slug },
        update: { name: category.name },
        create: category,
      })
    )
  );

  const categoryByName = new Map(
    categories.map((category) => [category.name, category.id])
  );

  await Promise.all(
    blogArticles.map((article) =>
      prisma.blogPost.upsert({
        where: { slug: article.slug },
        update: {
          title: article.title,
          categoryId: categoryByName.get(article.category),
          content: article.content,
          coverImage: article.image,
          tags: ["visa", "qatar", "guidance", article.region],
          links: article.links ?? [],
          isPublished: true,
          publishedAt: new Date(article.publishedAt),
        },
        create: {
          title: article.title,
          slug: article.slug,
          categoryId: categoryByName.get(article.category),
          content: article.content,
          coverImage: article.image,
          tags: ["visa", "qatar", "guidance", article.region],
          links: article.links ?? [],
          isPublished: true,
          publishedAt: new Date(article.publishedAt),
        },
      })
    )
  );

  const digitalPage = digitalMarketingFallback;
  const existingDigital = await prisma.digitalMarketingPage.findUnique({
    where: { id: "default" },
  });
  if (!existingDigital) {
    await prisma.digitalMarketingPage.create({
      data: {
        id: "default",
        heroTitle: digitalPage.heroTitle,
        heroIntro: digitalPage.heroIntro,
        metaTitle: digitalPage.metaTitle,
        metaDescription: digitalPage.metaDescription,
        storyTitle: digitalPage.storyTitle,
        storyLead: digitalPage.storyLead,
        steps: json(digitalPage.steps),
        categories: json(digitalPage.categories),
        pricingTitle: digitalPage.pricingTitle,
        pricingLead: digitalPage.pricingLead,
        tiers: json(digitalPage.tiers),
      },
    });
  }
}
main()
  .then(async () => {
    await prisma.$disconnect();
    await pool.end();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    await pool.end();
    process.exit(1);
  });
