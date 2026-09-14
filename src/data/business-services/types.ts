export type BusinessServiceSection = {
  title: string;
  intro?: string;
  groups?: {
    title: string;
    items: string[];
  }[];
  items?: string[];
};

export type BusinessService = {
  slug: string;
  category:
    | "business-setup"
    | "corporate-pro"
    | "hr"
    | "intellectual-property"
    | "support"
    | "other";
  categoryLabel: string;
  title: string;
  shortDesc: string;
  eyebrow: string;
  headline: string;
  subheadline: string;
  overviewTitle: string;
  overview: string;
  benefitsTitle: string;
  benefits: string[];
  sections: BusinessServiceSection[];
  whyUsTitle: string;
  whyUs: string[];
  ctaTitle: string;
  ctaBody: string;
  ctaNote?: string;
  primaryCta: string;
  secondaryCta: string;
  image: string;
};

export const businessServiceCategories = [
  {
    id: "business-setup" as const,
    label: "Business Setup Consultancy",
    description:
      "Company formation across mainland, QFC, free zones, and specialised structures in Qatar.",
  },
  {
    id: "corporate-pro" as const,
    label: "Corporate PRO Services",
    description:
      "Licensing, renewals, attestation, translations, and day-to-day government liaison.",
  },
  {
    id: "hr" as const,
    label: "HR Services",
    description:
      "Recruitment, outsourcing, executive search, EOR, and offshore staffing solutions.",
  },
  {
    id: "intellectual-property" as const,
    label: "Intellectual Property",
    description:
      "Trademark, copyright, and brand protection for growing businesses in Qatar.",
  },
  {
    id: "support" as const,
    label: "Support Services",
    description:
      "Sponsorship, compliance, ISO/ICV certification, business centre, and gate pass support.",
  },
  {
    id: "other" as const,
    label: "Other Services",
    description: "Global business setup and specialised advisory beyond core Qatar formation.",
  },
];

export function slugifyServiceTitle(title: string) {
  return title
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}
