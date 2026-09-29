export type SuccessStoryPillar = "visa" | "business";

export type SuccessStory = {
  name: string;
  destination: string;
  /** Visa stories — links the card to /countries/[slug] */
  countrySlug?: string;
  /** Business stories — links the card to /services/[slug] */
  serviceSlug?: string;
  flag: string;
  /** Optional CDN flag image for richer UI */
  flagImage?: string;
  visaType: string;
  title: string;
  story: string;
  image: string;
  pillar?: SuccessStoryPillar;
  /** Top badge text — admin customizable */
  badgeLabel?: string;
};

/**
 * Anonymized showcase content. Replace with verified, consented client stories.
 */
export const successStories: SuccessStory[] = [
  {
    name: "Ayaan M.",
    destination: "United Kingdom",
    countrySlug: "united-kingdom",
    flag: "🇬🇧",
    visaType: "Student Visa",
    title: "UK study journey",
    story: "From university selection to a confident visa submission.",
    image:
      "https://images.pexels.com/photos/2379005/pexels-photo-2379005.jpeg?auto=compress&cs=tinysrgb&w=900",
    pillar: "visa",
    badgeLabel: "Visa approved",
  },
  {
    name: "Nadia R.",
    destination: "Canada",
    countrySlug: "canada",
    flag: "🇨🇦",
    visaType: "Visitor Visa",
    title: "Canada family visit",
    story: "A clear document plan made the family visit possible.",
    image:
      "https://images.pexels.com/photos/3763188/pexels-photo-3763188.jpeg?auto=compress&cs=tinysrgb&w=900",
    pillar: "visa",
    badgeLabel: "Visa approved",
  },
  {
    name: "Fahim K.",
    destination: "Australia",
    countrySlug: "australia",
    flag: "🇦🇺",
    visaType: "Skilled Pathway",
    title: "Australia career move",
    story: "Profile-led guidance for the next step in his career.",
    image:
      "https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=900",
    pillar: "visa",
    badgeLabel: "Visa approved",
  },
  {
    name: "Sara H.",
    destination: "Germany",
    countrySlug: "germany",
    flag: "🇩🇪",
    visaType: "Study Visa",
    title: "Germany academic chapter",
    story: "A carefully prepared application for a new academic chapter.",
    image:
      "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=900",
    pillar: "visa",
    badgeLabel: "Visa approved",
  },
  {
    name: "Omar A.",
    destination: "United States",
    countrySlug: "united-states",
    flag: "🇺🇸",
    visaType: "Business Visa",
    title: "US business travel",
    story: "Interview preparation and documents aligned with his travel goal.",
    image:
      "https://images.pexels.com/photos/91227/pexels-photo-91227.jpeg?auto=compress&cs=tinysrgb&w=900",
    pillar: "visa",
    badgeLabel: "Visa approved",
  },
  {
    name: "Mariam S.",
    destination: "France",
    countrySlug: "france",
    flag: "🇫🇷",
    visaType: "Schengen Visa",
    title: "France Schengen trip",
    story: "A complete itinerary and application built with clarity.",
    image:
      "https://images.pexels.com/photos/1181690/pexels-photo-1181690.jpeg?auto=compress&cs=tinysrgb&w=900",
    pillar: "visa",
    badgeLabel: "Visa approved",
  },
  {
    name: "Hassan R.",
    destination: "100% Foreign Ownership WLL",
    serviceSlug: "100-percent-foreign-ownership-wll",
    flag: "🇶🇦",
    visaType: "LLC Formation",
    title: "Qatar company launch",
    story: "Trade name, CR, and bank onboarding completed with one clear roadmap.",
    image:
      "https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=900",
    pillar: "business",
    badgeLabel: "Setup complete",
  },
  {
    name: "Layla N.",
    destination: "Annual Corporate PRO Package",
    serviceSlug: "annual-corporate-pro-package",
    flag: "🇶🇦",
    visaType: "Corporate PRO",
    title: "PRO & licensing rhythm",
    story: "Renewals and municipality filings moved onto one predictable checklist.",
    image:
      "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=900",
    pillar: "business",
    badgeLabel: "Compliance ready",
  },
];
