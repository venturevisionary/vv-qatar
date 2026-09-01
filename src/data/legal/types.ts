export type LegalBlock =
  | { type: "paragraph"; text: string }
  | { type: "subheading"; text: string }
  | { type: "list"; items: string[] };

export type LegalSection = {
  id: string;
  title: string;
  blocks: LegalBlock[];
};

export type LegalDocument = {
  slug: string;
  path: string;
  title: string;
  shortTitle: string;
  eyebrow: string;
  description: string;
  lastUpdated: string;
  heroImage: string;
  heroAlt: string;
  intro: string[];
  sections: LegalSection[];
  closingNote?: string;
};
