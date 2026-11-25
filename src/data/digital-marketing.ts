export type DigitalStep = {
  id: string;
  title: string;
  text: string;
};

export type DigitalCard = {
  id: string;
  title: string;
  summary: string;
  included: string[];
};

export type DigitalCategory = {
  id: string;
  title: string;
  description: string;
  cards: DigitalCard[];
};

export type PricingTier = {
  id: string;
  name: string;
  price: string;
  period: string;
  features: string[];
  highlighted: boolean;
};

export type DigitalMarketingContent = {
  heroTitle: string;
  heroIntro: string;
  metaTitle: string;
  metaDescription: string;
  storyTitle: string;
  storyLead: string;
  steps: DigitalStep[];
  categories: DigitalCategory[];
  pricingTitle: string;
  pricingLead: string;
  tiers: PricingTier[];
};

export const digitalMarketingFallback: DigitalMarketingContent = {
  heroTitle: "Business Launch",
  heroIntro:
    "Venture Visionary in Doha puts a new company's brand, website, and marketing in place before the first campaign. The work follows one order: the name and the look, then the site, then the channels that send people to it, then the numbers that show whether any of it is working.",
  metaTitle: "Business Launch",
  metaDescription:
    "Brand, website, marketing, content, ads, search, and launch support for a new company in Doha. See what each stage includes and what it costs.",
  storyTitle: "The launch, from the name to the first month",
  storyLead:
    "We do not start with ads. A campaign needs a name, a site, and a reason for someone in Doha to enquire. These are the stages, in the order we work.",
  steps: [
    {
      id: "branding",
      title: "Branding",
      text: "We agree who the business is for, what it sells, and how it should look on a sign, a site, and a WhatsApp status. You leave with a logo, colours, and one sentence you can repeat.",
    },
    {
      id: "website",
      title: "Website",
      text: "The site states the offer, shows who is behind it, and gives people a way to write or call. Pages, a form, and a WhatsApp link, laid out so a phone can read them.",
    },
    {
      id: "marketing",
      title: "Marketing",
      text: "We pick the places your first customers already spend time, and we write a 90-day plan for what goes there. A channel is added only if it can produce an enquiry.",
    },
    {
      id: "content-and-ads",
      title: "Content and ads",
      text: "Posts, service pages, and a small paid test are written from the brand work, not from a stock caption. You approve the words and the spend before anything runs.",
    },
    {
      id: "measure-and-launch",
      title: "Measure and launch",
      text: "Analytics is tied to the form and the WhatsApp click. We stay for the opening weeks, then hand you the files, the logins, and a short note on how to run it.",
    },
  ],
  categories: [
    {
      id: "branding",
      title: "Branding",
      description:
        "The name, the look, and the words every later page and post has to follow.",
      cards: [
        {
          id: "positioning",
          title: "Positioning brief",
          summary:
            "A short brief that says who you serve in Qatar, what you sell, and the line that should appear on the site and the shopfront.",
          included: [
            "Audience notes for Doha",
            "A plain offer statement",
            "A look at nearby competitors",
            "Tone of voice for captions and replies",
          ],
        },
        {
          id: "visual-identity",
          title: "Visual identity",
          summary:
            "A logo and a small set of colours and type a printer or a developer can use without guessing.",
          included: [
            "Primary logo",
            "One-colour version for stamps and ads",
            "Colour codes",
            "Type pairing",
            "Profile picture for social accounts",
          ],
        },
        {
          id: "brand-sheet",
          title: "Brand sheet",
          summary:
            "One document the people posting for you can follow without calling for every caption.",
          included: [
            "Examples of what to publish and what to skip",
            "Photo direction",
            "Sample captions",
            "A file pack of logos and colours",
          ],
        },
      ],
    },
    {
      id: "website",
      title: "Website",
      description: "A site that explains the business and collects a real enquiry.",
      cards: [
        {
          id: "service-site",
          title: "Service site",
          summary:
            "The pages a new company actually needs, written in plain English and readable on a phone.",
          included: [
            "Home, about, services, and contact",
            "Mobile layout",
            "WhatsApp button",
            "Copy taken from the positioning brief",
          ],
        },
        {
          id: "enquiry-path",
          title: "Enquiry path",
          summary:
            "Messages land in an inbox you check, and the sender sees that the note went through.",
          included: [
            "Contact form",
            "Email notification",
            "Spam check",
            "A confirmation line after send",
          ],
        },
        {
          id: "search-basics",
          title: "Search basics",
          summary:
            "The setup that lets Google read the site and match it to your Google Business profile.",
          included: [
            "Page titles and descriptions",
            "Sitemap",
            "Analytics install",
            "Google Business profile checklist",
          ],
        },
      ],
    },
    {
      id: "marketing",
      title: "Marketing",
      description:
        "Where the first customers will see you, and what you will say when they do.",
      cards: [
        {
          id: "channel-plan",
          title: "Channel plan",
          summary:
            "A choice of channels for the first quarter, based on where your buyers in Qatar already are.",
          included: [
            "A shortlist, not a catalogue of every network",
            "Posting rhythm",
            "Audience notes",
            "A 90-day calendar",
          ],
        },
        {
          id: "social-presence",
          title: "Social presence",
          summary:
            "Profiles opened in the brand, with the first month of posts drafted for you to approve.",
          included: [
            "Profile setup",
            "Bio and website link",
            "12 post drafts",
            "Frames for stories",
          ],
        },
        {
          id: "launch-week",
          title: "Launch week",
          summary:
            "A tight run of posts and messages for the week you open, so the site does not go live in silence.",
          included: [
            "Opening announcement",
            "A note from the founder",
            "An offer post",
            "A one-page briefing for staff",
          ],
        },
      ],
    },
    {
      id: "content-ads-search",
      title: "Content, ads, and search",
      description: "The writing and the paid placements that keep the site from sitting empty.",
      cards: [
        {
          id: "site-writing",
          title: "Site writing",
          summary:
            "Service pages and short pieces a person in Doha can read without a glossary.",
          included: [
            "Service page copy",
            "Four articles or posts",
            "Captions",
            "A consistency pass against the brand sheet",
          ],
        },
        {
          id: "paid-ads",
          title: "Paid ads",
          summary:
            "A supervised test on one platform, with a budget you set and a rule for when we pause it.",
          included: [
            "Account setup",
            "Two audiences",
            "Ad copy and images",
            "A weekly spend note",
            "Pause rules. Media spend is paid to the platform, not to us",
          ],
        },
        {
          id: "search-visibility",
          title: "Search visibility",
          summary:
            "On-page fixes and a Google Business profile that says the same thing as the website.",
          included: [
            "A keyword list for your services",
            "Title rewrites",
            "Profile categories and photos",
            "A monthly note on rankings",
          ],
        },
      ],
    },
    {
      id: "analytics-launch",
      title: "Analytics and launch support",
      description: "Numbers you can read, and a person on the desk while you open.",
      cards: [
        {
          id: "analytics",
          title: "Analytics",
          summary:
            "A simple view of visits, enquiries, and which page or ad sent them.",
          included: [
            "GA4 property",
            "Events for the form and the WhatsApp click",
            "A one-page monthly report",
          ],
        },
        {
          id: "opening-support",
          title: "Opening support",
          summary:
            "Two weeks beside you after go-live, for the things that only show up once real people arrive.",
          included: [
            "Inbox check",
            "Broken-link pass",
            "Ad pause if spend runs hot",
            "One revision round",
          ],
        },
        {
          id: "handover",
          title: "Handover",
          summary: "You own the files and the accounts. We write down where each login lives.",
          included: [
            "Brand files",
            "Website access",
            "Ad account access",
            "A one-page operating note",
          ],
        },
      ],
    },
  ],
  pricingTitle: "What a launch costs",
  pricingLead:
    "Three ways to start. The middle desk is the one we use when a company wants the brand, the site, and the first marketing in one engagement. Figures are in Qatari riyal and cover our work. Media budgets are separate and agreed before an ad runs.",
  tiers: [
    {
      id: "foundation",
      name: "Foundation",
      price: "QAR 7,500",
      period: "per project",
      highlighted: false,
      features: [
        "Positioning brief and visual identity",
        "Five-page website with enquiry form and WhatsApp",
        "Google Business checklist",
        "One revision round",
      ],
    },
    {
      id: "launch-desk",
      name: "Launch desk",
      price: "QAR 16,500",
      period: "per project",
      highlighted: true,
      features: [
        "Everything in Foundation",
        "90-day channel plan and 12 social drafts",
        "Launch week copy",
        "Analytics on the form and WhatsApp clicks",
        "Two weeks of opening support",
      ],
    },
    {
      id: "market-desk",
      name: "Market desk",
      price: "QAR 28,000",
      period: "per project",
      highlighted: false,
      features: [
        "Everything in Launch desk",
        "Paid test on one platform for 30 days",
        "Four written pieces for the site",
        "Search titles and a monthly ranking note",
        "Handover of files, logins, and the operating note",
      ],
    },
  ],
};
