import type { LegalBlock } from "./types";

export const LEGAL_LAST_UPDATED = "August 28, 2026";

export const legalHero = {
  image:
    "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=1800&q=85",
  alt: "Professional documents and compliance materials on a desk",
};

export const legalContactBlocks: LegalBlock[] = [
  {
    type: "paragraph",
    text: "Venture Visionary Visa Consultancy",
  },
  {
    type: "paragraph",
    text: "Operated by Venture Visionary Trading, Contracting & Services W.L.L.",
  },
  {
    type: "list",
    items: [
      "Email: info@vvqatar.com",
      "Phone: +974 3310 1998",
      "Website: https://www.vvqatar.com",
      "Location: Doha, State of Qatar",
    ],
  },
];

export const legalDocumentsNav = [
  { path: "/privacy-policy", label: "Privacy Policy" },
  { path: "/cookie-policy", label: "Cookie Policy" },
  { path: "/terms-and-conditions", label: "Terms & Conditions" },
  { path: "/refund-policy", label: "Refund & Cancellation" },
] as const;
