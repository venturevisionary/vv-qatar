/**
 * Generates src/data/business-services/catalog.ts
 * Run: node scripts/generate-business-services.mjs
 */
import fs from "node:fs";
import path from "node:path";

const imagesBySlug = {
  "100-percent-foreign-ownership-wll": "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1600&q=85",
  "51-49-partnership-wll": "https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=1600&q=85",
  "100-percent-gcc-ownership-wll": "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1600&q=85",
  "qatar-financial-centre-qfc": "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1600&q=85",
  "qatar-free-zones-qfz": "https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=1600&q=85",
  "qatar-science-technology-park-qstp": "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&w=1600&q=85",
  "media-city-qatar": "https://images.unsplash.com/photo-1478737270239-2f02b77fc618?auto=format&fit=crop&w=1600&q=85",
  "holding-company": "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1600&q=85",
  "special-purpose-company": "https://images.unsplash.com/photo-1553729459-efe14ef6055d?auto=format&fit=crop&w=1600&q=85",
  "trade-representative-office": "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1600&q=85",
  "foreign-branch-office": "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1600&q=85",
  "legal-translation": "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=1600&q=85",
  "document-attestation": "https://images.unsplash.com/photo-1586281380349-632531db7ed4?auto=format&fit=crop&w=1600&q=85",
  "company-renewals": "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1600&q=85",
  "share-transfer": "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=1600&q=85",
  "conversion-to-100-percent-foreign-wll": "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?auto=format&fit=crop&w=1600&q=85",
  "company-liquidation": "https://images.unsplash.com/photo-1554224154-26032ffc0d07?auto=format&fit=crop&w=1600&q=85",
  "company-classification": "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1600&q=85",
  "articles-of-association-amendment": "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=1600&q=85",
  "add-or-remove-activities": "https://images.unsplash.com/photo-1434626881859-194d67b2b86f?auto=format&fit=crop&w=1600&q=85",
  "legal-contract-drafting": "https://images.unsplash.com/photo-1505664194779-8beaceb93744?auto=format&fit=crop&w=1600&q=85",
  "power-of-attorney": "https://images.unsplash.com/photo-1600880292089-90a7e086ee0c?auto=format&fit=crop&w=1600&q=85",
  "annual-corporate-pro-package": "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=1600&q=85",
  "recruitment-services": "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1600&q=85",
  "outsourcing-services": "https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=1600&q=85",
  "executive-search-headhunting": "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=1600&q=85",
  "employer-of-record-eor": "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1600&q=85",
  "offshore-contract-staffing": "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1600&q=85",
  "trademark-registration": "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=1600&q=85",
  "trademark-search": "https://images.unsplash.com/photo-1586281380117-5a60ae2050cc?auto=format&fit=crop&w=1600&q=85",
  "copyright-registration": "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=1600&q=85",
  "patent-registration": "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1600&q=85",
  "local-qatari-sponsorship": "https://images.unsplash.com/photo-1559136555-9303baea8ebd?auto=format&fit=crop&w=1600&q=85",
  "corporate-sponsorship": "https://images.unsplash.com/photo-1556761175-4b46a572b786?auto=format&fit=crop&w=1600&q=85",
  "compliance-management": "https://images.unsplash.com/photo-1507925921958-8a62f3d1a50d?auto=format&fit=crop&w=1600&q=85",
  "iso-certification": "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1600&q=85",
  "icv-certification": "https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?auto=format&fit=crop&w=1600&q=85",
  "business-center": "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1600&q=85",
  "gate-pass-services": "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1600&q=85",
  "business-setup-serbia": "https://images.unsplash.com/photo-1519677100203-a0e668c92439?auto=format&fit=crop&w=1600&q=85"
};

const cat = {
  setup: ["business-setup", "Business Setup Consultancy"],
  pro: ["corporate-pro", "Corporate PRO Services"],
  hr: ["hr", "HR Services"],
  ip: ["intellectual-property", "Intellectual Property"],
  support: ["support", "Support Services"],
  other: ["other", "Other Services"],
};

function svc(partial) {
  const [category, categoryLabel] = partial.cat;
  return {
    slug: partial.slug,
    category,
    categoryLabel,
    title: partial.title,
    shortDesc: partial.shortDesc,
    eyebrow: partial.eyebrow ?? categoryLabel,
    headline: partial.headline,
    subheadline: partial.subheadline,
    overviewTitle: partial.overviewTitle ?? "Overview",
    overview: partial.overview,
    benefitsTitle: partial.benefitsTitle ?? "Key Benefits",
    benefits: partial.benefits,
    sections: partial.sections ?? [],
    whyUsTitle: partial.whyUsTitle ?? "Why Choose Venture Visionary?",
    whyUs: partial.whyUs,
    ctaTitle: partial.ctaTitle,
    ctaBody: partial.ctaBody,
    ctaNote: partial.ctaNote,
    primaryCta: partial.primaryCta ?? "Get Free Consultation",
    secondaryCta: partial.secondaryCta ?? "WhatsApp Us Now",
    image: imagesBySlug[partial.slug] ?? partial.image,
  };
}

const services = [
  svc({
    cat: cat.setup,
    slug: "100-percent-foreign-ownership-wll",
    title: "100% Foreign Ownership WLL",
    shortDesc:
      "Establish a 100% foreign-owned WLL in Qatar with full control and no local partnership requirement.",
    eyebrow: "Business Setup",
    headline: "Establish Your Company in Qatar with Full Ownership",
    subheadline:
      "Start your business in Qatar with complete control and zero local partnership requirements. We help foreign investors legally establish 100% foreign-owned WLL companies with a smooth, hassle-free process.",
    overview:
      "Qatar has opened its market to global investors by allowing 100% foreign ownership in most sectors. This makes it one of the most attractive destinations for entrepreneurs and investors looking to expand in the GCC region. With our expert guidance, you can set up your company quickly while ensuring full compliance with local regulations.",
    benefits: [
      "100% foreign ownership — no local sponsor required",
      "Full control over operations and decision-making",
      "Limited liability protection for shareholders",
      "Corporate bank account opening support",
      "Eligibility for residence visas (owner + employees)",
      "Access to Qatar’s growing economy and GCC market",
      "Fast-track company formation process",
      "Government-compliant structure and documentation",
    ],
    sections: [
      {
        title: "Our End-to-End Services",
        intro: "We provide complete support for setting up your company in Qatar.",
        groups: [
          {
            title: "Business Setup Support",
            items: [
              "Initial consultation and feasibility study",
              "Business activity selection guidance",
              "Company name reservation and approval",
            ],
          },
          {
            title: "Legal & Documentation",
            items: [
              "Drafting Articles of Association (AOA)",
              "Legal documentation and compliance support",
              "Submission to the Ministry of Commerce & Industry",
            ],
          },
          {
            title: "Licensing & Registration",
            items: [
              "Commercial Registration (CR)",
              "Trade License issuance",
              "Tax registration and tax number (TIN)",
            ],
          },
          {
            title: "Banking, Visas & Operations",
            items: [
              "Corporate bank account assistance",
              "Office setup guidance",
              "Investor and employee visa processing",
              "Residency (QID) processing",
            ],
          },
        ],
      },
    ],
    whyUs: [
      "Local market expertise in Qatar",
      "Fast, transparent, and reliable process",
      "Dedicated consultant for each client",
      "End-to-end business support",
      "Trusted by entrepreneurs and investors",
    ],
    ctaTitle: "Ready to Start Your Business in Qatar?",
    ctaBody:
      "Get expert guidance and establish your 100% foreign-owned company with full compliance and clarity.",
  }),

  svc({
    cat: cat.setup,
    slug: "51-49-partnership-wll",
    title: "51%-49% Partnership WLL",
    shortDesc:
      "Form a partnership WLL with a Qatari partner while protecting operational control through legal agreements.",
    eyebrow: "Business Setup",
    headline: "Establish Your Business with a Local Partnership Structure",
    subheadline:
      "Start your company in Qatar through a 51%-49% partnership model, with the foreign investor retaining operational control through legally structured agreements.",
    overview:
      "The 51%-49% WLL is one of the most traditional and widely used business structures in Qatar. It is ideal for businesses operating in sectors where full foreign ownership is not permitted or where a local partner adds strategic value. With the right legal framework, foreign investors can secure operational control, profit distribution rights, and decision authority.",
    benefits: [
      "Access to restricted business activities in Qatar",
      "Local market credibility through Qatari partnership",
      "Possibility to structure profit-sharing independently",
      "Full operational control through side agreements",
      "Eligibility for government projects and tenders",
      "Ability to open corporate bank accounts",
      "Residence visas for investors and employees",
      "Strong local networking opportunities",
    ],
    sections: [
      {
        title: "Complete Partnership Setup Support",
        groups: [
          {
            title: "Business Setup Support",
            items: [
              "Initial consultation and structure planning",
              "Identifying a suitable Qatari partner (if required)",
              "Business activity selection and approval",
            ],
          },
          {
            title: "Legal Structuring & Agreements",
            items: [
              "Drafting Memorandum of Association (MOA)",
              "Side agreement drafting for profit and control protection",
              "Legal advisory for ownership protection",
            ],
          },
          {
            title: "Licensing, Banking & Visas",
            items: [
              "Company name reservation and Commercial Registration",
              "Trade License and Chamber of Commerce registration",
              "Corporate bank account opening assistance",
              "Investor visa, employee visa, and QID processing",
            ],
          },
        ],
      },
      {
        title: "Ownership & Control Insight",
        intro:
          "Although the legal structure requires a 51% Qatari partner, we help implement side agreements for profit distribution, management control clauses, and decision-making authority protection — so your business remains operationally controlled by you.",
        items: [
          "Side agreements for profit distribution",
          "Management control clauses",
          "Decision-making authority protection",
        ],
      },
    ],
    whyUs: [
      "Trusted expertise in Qatar company formation",
      "Transparent and legally compliant process",
      "Strong local partner network",
      "End-to-end business support",
      "Fast and efficient setup",
    ],
    ctaTitle: "Start Your Partnership Company Today",
    ctaBody:
      "Looking to establish your company in Qatar under a partnership model? Contact us for free consultation and tailored guidance.",
  }),

  svc({
    cat: cat.setup,
    slug: "100-percent-gcc-ownership-wll",
    title: "100% GCC Ownership WLL",
    shortDesc:
      "GCC nationals can establish a Qatar company with full ownership and equal commercial rights.",
    eyebrow: "Business Setup",
    headline: "Start Your Business in Qatar with Full GCC Ownership",
    subheadline:
      "If you are a GCC national, establish your company in Qatar with 100% ownership and enjoy rights and privileges comparable to Qatari citizens — without a local partner.",
    overview:
      "Leverage Qatar’s powerful economy, strategic location, and business-friendly environment to expand your success across the Gulf with a fully owned GCC company structure.",
    benefitsTitle: "Why Choose This Structure?",
    benefits: [
      "Full ownership with no Qatari partner required",
      "Equal legal rights as Qatari nationals in eligible activities",
      "Access to most business activities",
      "Easy company formation process",
      "Strong government support",
      "Expand freely across GCC markets",
    ],
    sections: [
      {
        title: "What We Do for You",
        items: [
          "GCC eligibility verification",
          "Company name reservation and approval",
          "Commercial Registration (CR) and Trade License",
          "Tax card and registration",
          "Corporate bank account opening",
          "Visa and residency processing",
          "Articles of Association drafting",
          "Trademark and IP protection support",
          "Accounting and compliance support",
        ],
      },
      {
        title: "Key Requirements",
        items: [
          "Valid GCC nationality proof",
          "Minimum capital (depending on activity)",
          "Office address in Qatar",
          "Required approvals for specific activities",
        ],
      },
    ],
    whyUs: [
      "GCC company formation experts",
      "Fast and hassle-free setup",
      "Transparent pricing",
      "Dedicated business consultant",
      "End-to-end support",
    ],
    ctaTitle: "Ready to Start Your Business in Qatar?",
    ctaBody:
      "Don’t miss the opportunity to own your company 100% in one of the fastest-growing economies in the Gulf.",
    ctaNote: "Set up your GCC company in just 5–10 working days. Trusted by entrepreneurs across Qatar.",
  }),

  svc({
    cat: cat.setup,
    slug: "qatar-financial-centre-qfc",
    title: "Qatar Financial Centre (QFC)",
    shortDesc:
      "Form a QFC company with 100% foreign ownership, English common law, and international market access.",
    eyebrow: "Business Setup",
    headline: "Establish Your Business in a World-Class Financial Hub",
    subheadline:
      "Set up your company in the Qatar Financial Centre — a globally recognised platform offering 100% foreign ownership, a robust legal framework, and access to international markets.",
    overview:
      "Position your business in the heart of the Middle East with a system designed for growth, scalability, and global expansion under an independent regulatory environment.",
    benefitsTitle: "Why Choose QFC?",
    benefits: [
      "100% foreign ownership",
      "Independent legal and regulatory framework",
      "0% personal income tax",
      "Competitive corporate tax on local profits",
      "No currency restrictions",
      "English common law system",
      "Full repatriation of profits",
      "Access to global and regional markets",
    ],
    sections: [
      {
        title: "Business Activities You Can Operate",
        groups: [
          {
            title: "Financial Services",
            items: [
              "Asset management, insurance, banking support, and capital market services",
            ],
          },
          {
            title: "Professional Services",
            items: [
              "Consulting, legal advisory, accounting, and business services",
            ],
          },
          {
            title: "Corporate Headquarters",
            items: ["Regional HQ setup for international companies"],
          },
          {
            title: "Digital & Media",
            items: [
              "Tech startups, digital marketing, and content production",
            ],
          },
        ],
      },
      {
        title: "Available Legal Structures",
        items: [
          "Limited Liability Company (LLC)",
          "Branch of Foreign Company",
          "Special Purpose Company (SPV)",
          "Holding Company",
        ],
      },
      {
        title: "Our End-to-End QFC Setup Services",
        items: [
          "Business structure strategy and consultation",
          "QFC license application and approval",
          "Company registration and documentation",
          "Office space solutions",
          "Corporate bank account assistance",
          "Visa and residency processing",
          "Compliance and post-setup support",
        ],
      },
    ],
    whyUs: [
      "QFC formation specialists",
      "Fast-track company setup",
      "Transparent pricing",
      "Dedicated account manager",
      "Ongoing business support",
    ],
    ctaTitle: "Ready to Launch Your QFC Company?",
    ctaBody:
      "Take advantage of Qatar’s most powerful business ecosystem and start your company with confidence.",
  }),

  svc({
    cat: cat.setup,
    slug: "qatar-free-zones-qfz",
    title: "Qatar Free Zones (QFZ)",
    shortDesc:
      "Launch in Qatar Free Zones with 100% ownership, tax advantages, and world-class logistics infrastructure.",
    eyebrow: "Business Setup",
    headline: "Build Your Business in Qatar’s Most Advanced Free Zones",
    subheadline:
      "Launch your company in the Qatar Free Zones and enjoy 100% foreign ownership, tax advantages, and a business ecosystem designed for global growth.",
    overview:
      "Position your company in a strategic hub connecting Asia, Europe, and the Middle East with premium infrastructure and fast-track setup pathways.",
    benefitsTitle: "Why Choose Qatar Free Zones?",
    benefits: [
      "100% foreign ownership",
      "0% corporate and personal income tax advantages",
      "Full profit repatriation",
      "No customs duties on imports (eligible cases)",
      "World-class infrastructure",
      "Fast-track business setup",
      "Access to a global logistics network",
    ],
    sections: [
      {
        title: "Prime Free Zone Locations",
        groups: [
          {
            title: "Hamad International Airport Free Zone",
            items: [
              "Perfect for aviation, logistics, e-commerce, and freight services",
            ],
          },
          {
            title: "Hamad Port Free Zone",
            items: ["Ideal for trading, distribution, and light manufacturing"],
          },
          {
            title: "Ras Bufontas Free Zone",
            items: [
              "Best for technology, industrial, and petrochemical sectors",
            ],
          },
          {
            title: "Umm Al Houl Free Zone",
            items: [
              "Designed for heavy industries and large-scale manufacturing",
            ],
          },
        ],
      },
      {
        title: "License Types Available",
        items: [
          "Trading License (Import & Export)",
          "Industrial License (Manufacturing & Production)",
          "Service License (Consultancy & Professional Services)",
          "Logistics License (Warehousing & Distribution)",
        ],
      },
      {
        title: "Our End-to-End Setup Services",
        items: [
          "Business activity and location consultation",
          "Free zone selection strategy",
          "License application and approval",
          "Company registration and documentation",
          "Office/warehouse setup",
          "Corporate bank account assistance",
          "Visa and residency processing",
          "Ongoing compliance and support",
        ],
      },
    ],
    whyUs: [
      "Free zone specialists with proven experience",
      "Fast and smooth incorporation process",
      "Transparent pricing — no hidden costs",
      "Dedicated account manager",
      "Full business support after setup",
    ],
    ctaTitle: "Ready to Launch Your Free Zone Company?",
    ctaBody:
      "Take advantage of Qatar’s tax-efficient free zone ecosystem and scale your company globally.",
  }),
];

// Continue adding remaining services in second write via append pattern
const more = [];
more.push(
  svc({
    cat: cat.setup,
    slug: "qatar-science-technology-park-qstp",
    title: "Qatar Science and Technology Park (QSTP)",
    shortDesc:
      "Secure QSTP market entry for R&D-focused tech enterprises with turnkey incorporation support.",
    eyebrow: "Innovation Setup",
    headline: "Engineering Global Innovation in the Heart of Qatar",
    subheadline:
      "Secure your foothold in the Qatar Science & Technology Park. Venture Visionary provides strategic counsel and turnkey incorporation for ambitious tech enterprises.",
    overviewTitle: "A Sovereign Hub for Breakthrough Discovery",
    overview:
      "QSTP is a world-class ecosystem dedicated to research, development, and innovation. We bridge the gap between your proprietary technology and Qatar’s R&D landscape, providing a seamless launchpad for startups and multinationals alike.",
    benefitsTitle: "Unrivaled Benefits. Absolute Control.",
    benefits: [
      "100% sovereign ownership and equity control",
      "0% corporate and personal income tax advantages for eligible setups",
      "100% repatriation of profits and capital",
      "Robust IP protection frameworks",
      "Proximity to advanced facilities and Qatar University talent",
    ],
    sections: [
      {
        title: "Where Future Industries Converge",
        groups: [
          {
            title: "Focus Areas",
            items: [
              "Applied research and tech development",
              "Technology-based entrepreneurship",
              "AI, robotics, data science and analytics",
              "Energy technologies, IoT, and blockchain",
              "Cybersecurity, aerospace and defense",
              "Healthcare technologies and biotech",
            ],
          },
        ],
      },
      {
        title: "The Venture Visionary Method",
        items: [
          "Strategic business modeling for QSTP R&D criteria",
          "End-to-end QSTP license application management",
          "Technology validation support",
          "Facility and operational setup guidance",
        ],
      },
    ],
    whyUs: [
      "Deep knowledge of Qatar’s innovation ecosystem",
      "Accelerated licensing and reduced friction",
      "Holistic PRO, visa, and banking support",
    ],
    ctaTitle: "Ready to Lead the Tech Renaissance in Qatar?",
    ctaBody:
      "QSTP entry is selective. Partner with experts who understand high-stakes technology setup.",
    primaryCta: "Schedule a Strategic Briefing",
    secondaryCta: "WhatsApp our Senior Consultant",
  }),
  svc({
    cat: cat.setup,
    slug: "media-city-qatar",
    title: "Media City Qatar",
    shortDesc:
      "Establish your media, digital, or creative company in Qatar’s premier creative free zone.",
    eyebrow: "Creative Setup",
    headline: "Empowering the Next Generation of Global Storytellers",
    subheadline:
      "Establish your media venture in Qatar’s premier creative free zone with a strategic legal framework for digital innovators, broadcasters, and production houses.",
    overviewTitle: "A Hub Where Creativity Meets Capital",
    overview:
      "Media City Qatar is a global magnet for content creators and tech-media pioneers. We streamline your entry into this tax-efficient ecosystem so you can focus on production while we handle regulatory complexity.",
    benefitsTitle: "Designed for Global Dominance",
    benefits: [
      "100% ownership for eligible media firms",
      "0% corporate and personal income tax advantages",
      "Unrestricted capital flow and profit repatriation",
      "Proximity to studios and digital infrastructure",
      "Strong IP protection for content and trademarks",
    ],
    sections: [
      {
        title: "Built for Every Facet of the Media Landscape",
        items: [
          "Digital and immersive media, gaming, and social agencies",
          "Broadcasting, radio, and OTT streaming platforms",
          "Film, animation, and post-production studios",
          "Publishing and digital journalism",
          "Advertising, PR, and media buying firms",
        ],
      },
      {
        title: "Our Media City Setup Ecosystem",
        items: [
          "Media portfolio and strategy support",
          "Licensing and entity formation",
          "Residency and talent visas",
          "Studio space and operational readiness support",
        ],
      },
    ],
    whyUs: [
      "Industry expertise in creative and media licensing",
      "Fast-track local execution",
      "End-to-end partnership from consultation to launch",
    ],
    ctaTitle: "Ready to Script Your Success in Qatar?",
    ctaBody:
      "Join media innovators at Media City. Contact Venture Visionary for a confidential strategy briefing.",
    primaryCta: "Schedule a Free Consultation",
  }),
  svc({
    cat: cat.setup,
    slug: "holding-company",
    title: "Holding Company",
    shortDesc:
      "Architect a Qatar holding structure to centralise assets, optimise control, and protect your group.",
    eyebrow: "Corporate Structure",
    headline: "Consolidate. Protect. Scale.",
    subheadline:
      "Architect a robust corporate hierarchy with a Qatar Holding Company. Centralise assets, optimise efficiency, and secure your global legacy.",
    overviewTitle: "The Foundation of Corporate Power",
    overview:
      "A holding company is designed to hold shares, real estate, and intellectual property under one umbrella while insulating core wealth from operational risks.",
    benefits: [
      "Asset protection across subsidiary liabilities",
      "Centralised wealth and cash-flow management",
      "Fiscal optimisation across the group",
      "Operational privacy with multi-vertical control",
      "Cleaner succession and ownership transfer planning",
    ],
    sections: [
      {
        title: "Holding Company Capabilities",
        items: [
          "Equity holdings in WLL, QFC, or international companies",
          "Centralised IP ownership and licensing",
          "Real estate portfolio management",
          "Global cash management across subsidiaries",
        ],
      },
      {
        title: "Our Incorporation Roadmap",
        items: [
          "Strategic architecture of holding-subsidiary hierarchy",
          "MOCI or QFC entity formation",
          "Custom AOA and governance framework",
          "Compliance and PRO support",
        ],
      },
    ],
    whyUs: [
      "Unrivaled privacy and structural sophistication",
      "Local expertise with global standards",
      "Turnkey execution including banking assistance",
    ],
    ctaTitle: "Ready to Elevate Your Corporate Structure?",
    ctaBody:
      "Don’t just own a business — build an empire. Request a confidential holding company assessment.",
    primaryCta: "Initiate Your Strategy Briefing",
  }),
  svc({
    cat: cat.setup,
    slug: "special-purpose-company",
    title: "Special Purpose Company",
    shortDesc:
      "Create an SPC/SPV for project finance, asset securitisation, and precise risk isolation.",
    eyebrow: "Corporate Structure",
    headline: "Engineered for Security. Structured for Success.",
    subheadline:
      "Protect core assets and streamline high-stakes transactions with a Special Purpose Company in Qatar.",
    overviewTitle: "The Ultimate Shield for High-Value Transactions",
    overview:
      "An SPC (or SPV) is a distinct legal entity created for a narrow objective — isolating risk, managing a single asset, or facilitating complex financing and acquisitions.",
    benefits: [
      "Absolute risk isolation from the parent organisation",
      "Asset securitisation framework",
      "Cleaner project-specific financing",
      "Regulatory flexibility via QFC where suitable",
      "Operational clarity for joint ventures and acquisitions",
    ],
    sections: [
      {
        title: "SPC Core Applications",
        items: [
          "Project finance for infrastructure, energy, or tech",
          "Real estate investment holding",
          "Intellectual property management",
          "Mergers and acquisitions vehicles",
        ],
      },
      {
        title: "The Venture Visionary Roadmap",
        items: [
          "Structural design (mainland vs QFC)",
          "Entity incorporation and specialised AOA",
          "Governance and compliance setup",
          "Banking and capital assistance",
        ],
      },
    ],
    whyUs: [
      "Elite structuring for complex documentation",
      "Fast-track deployment without compliance compromise",
      "Local depth with global investment standards",
    ],
    ctaTitle: "Secure Your Next Venture with Precision",
    ctaBody:
      "Don’t leave your project’s risk profile to chance. Request a confidential SPC analysis.",
    primaryCta: "Initiate a Private Briefing",
  }),
  svc({
    cat: cat.setup,
    slug: "trade-representative-office",
    title: "Trade Representative Office",
    shortDesc:
      "Establish a low-risk Qatar market presence for research, liaison, and brand visibility.",
    eyebrow: "Market Entry",
    headline: "Establish Presence. Observe. Conquer.",
    subheadline:
      "Test the pulse of the Qatari market with a Trade Representative Office under 100% foreign control.",
    overviewTitle: "The Low-Risk Gateway to the GCC",
    overview:
      "A Trade Representative Office is ideal when you are not yet ready for full commercial launch. It promotes your brand, conducts research, and liaises with clients — without direct sales or trading.",
    benefits: [
      "100% foreign ownership — no local partner required",
      "On-ground market intelligence in Doha",
      "Legal brand presence and visibility",
      "Direct liaison with clients and government entities",
      "Foundation to convert later into a branch or WLL",
    ],
    sections: [
      {
        title: "Representative Office Capabilities",
        items: [
          "Marketing and promotion of parent company services",
          "Client liaison and relationship management",
          "Market research and feasibility studies",
          "Administrative support for global headquarters",
        ],
      },
      {
        title: "Our Representative Office Roadmap",
        items: [
          "MOCI authorisation strategy",
          "Licensing and Commercial Registration",
          "Trade name and corporate identity setup",
          "Representative manager visas and residency",
        ],
      },
    ],
    whyUs: [
      "Global standards for multinational clients",
      "Local insight for friction-free MOCI setup",
      "Future-proof expansion planning for the GCC",
    ],
    ctaTitle: "Begin Your Qatar Chapter Today",
    ctaBody:
      "Don’t enter the market blind. Establish a professional presence with Venture Visionary.",
    primaryCta: "Initiate Your Market Entry Briefing",
  }),
  svc({
    cat: cat.setup,
    slug: "foreign-branch-office",
    title: "Foreign Branch Office",
    shortDesc:
      "Expand into Qatar as a direct extension of your parent company with 100% foreign control.",
    eyebrow: "Market Entry",
    headline: "Extend Your Global Footprint. Retain Your Corporate Identity.",
    subheadline:
      "Seamlessly expand international operations into Qatar with a Foreign Branch Office — 100% control and no local equity requirement.",
    overviewTitle: "A Direct Line to Qatar’s Growth",
    overview:
      "A Foreign Branch Office is ideal for companies with a contract in Qatar or those wanting a direct legal extension of the parent entity. Leverage your global track record without forming a separate subsidiary.",
    benefits: [
      "100% foreign control with no local partner",
      "Use parent company track record for tenders",
      "Tax-efficient operations with centralised accounting",
      "Full profit repatriation",
      "Typically no local minimum paid-up capital requirement",
    ],
    sections: [
      {
        title: "Branch Office Capabilities",
        items: [
          "Contract fulfillment for government and private projects",
          "Direct commercial activity authorised by parent charter",
          "Eligibility for major national tenders",
          "Unified global branding in Qatar",
        ],
      },
      {
        title: "Our Branch Setup Ecosystem",
        items: [
          "MOCI and government liaison",
          "Ministerial decree management where required",
          "Commercial Registration and TIN",
          "Corporate banking and PRO/visa support",
        ],
      },
    ],
    whyUs: [
      "Expertise in complex ministerial approvals",
      "Speed to market for contract deadlines",
      "Ongoing corporate support for renewals and amendments",
    ],
    ctaTitle: "Ready to Deploy Your Expertise in Qatar?",
    ctaBody:
      "Don’t let bureaucracy slow your expansion. Establish your branch with precision and authority.",
    primaryCta: "Initiate Your Corporate Expansion",
  })
);

services.push(...more);

const pro = [
  svc({
    cat: cat.pro,
    slug: "legal-translation",
    title: "Legal Translation",
    shortDesc:
      "MOJ-certified legal translations accepted by Qatari ministries, courts, and embassies.",
    eyebrow: "Corporate PRO",
    headline: "Precision in Every Syllable. Authority in Every Page.",
    subheadline:
      "Venture Visionary provides MOJ-certified translations that are legally binding, culturally accurate, and government-approved.",
    overviewTitle: "Bridging the Language Gap in Global Business",
    overview:
      "In Qatar, translation quality can decide whether a contract moves forward or stalls. We deliver certified legal accuracy recognised by ministries, courts, and embassies.",
    benefitsTitle: "Why Accuracy is Non-Negotiable",
    benefits: [
      "Ministry of Justice (MOJ) certified",
      "Specialised legal, medical, engineering, and financial terminology",
      "Strict confidentiality protocols",
      "Rapid turnaround with meticulous review",
      "Accepted by embassies and international organisations",
    ],
    sections: [
      {
        title: "Our Translation Spectrum",
        groups: [
          {
            title: "Corporate & Commercial",
            items: [
              "Articles of Association and memorandums",
              "Commercial Registrations and Trade Licenses",
              "Board resolutions and Power of Attorney",
              "Tender documents and JV agreements",
            ],
          },
          {
            title: "Legal & Judicial",
            items: [
              "Court judgments and legal summons",
              "Notarised contracts and agreements",
              "Affidavits and witness statements",
            ],
          },
          {
            title: "Personal & Educational",
            items: [
              "Educational certificates and transcripts",
              "Birth, marriage, and death certificates",
              "Police clearance and experience letters",
            ],
          },
        ],
      },
      {
        title: "A Triple-Layer Quality Guarantee",
        items: [
          "Expert subject-matter translation",
          "Senior linguistic review",
          "Certification and digital/physical delivery",
        ],
      },
    ],
    whyUs: [
      "Multilingual support across 50+ languages",
      "Qatari legal context and ministry terminology",
      "Fast-track options for urgent deadlines",
    ],
    ctaTitle: "Ready to Certify Your Success?",
    ctaBody: "Don’t risk legal standing with generic translations. Trust Qatari linguistic compliance experts.",
    primaryCta: "Request a Quote",
  }),
  svc({
    cat: cat.pro,
    slug: "document-attestation",
    title: "Document Attestation",
    shortDesc:
      "End-to-end attestation across home country, embassy, and MOFA Qatar for personal and corporate documents.",
    eyebrow: "Corporate PRO",
    headline: "Your Credentials. Globally Validated.",
    subheadline:
      "Unlock opportunities in Qatar with seamless document attestation — from degrees to corporate contracts.",
    overviewTitle: "The Gateway to Legal Recognition",
    overview:
      "We manage the full authentication chain across local ministries, international embassies, and the Ministry of Foreign Affairs (MOFA) so your documents are legally valid in Qatar.",
    benefits: [
      "MOFA Qatar specialist handling",
      "Coordination across 100+ countries",
      "Secure logistics with tracking",
      "Compliance with labour and commercial requirements",
      "Turnkey Notary → Embassy → MOFA chain",
    ],
    sections: [
      {
        title: "Our Attestation Portfolio",
        groups: [
          {
            title: "Personal & Vital Documents",
            items: [
              "Degrees, diplomas, and transcripts",
              "Birth, marriage, and death certificates",
              "Police clearance and experience letters",
            ],
          },
          {
            title: "Corporate & Commercial Documents",
            items: [
              "AOA and certificates of incorporation",
              "Power of Attorney and board resolutions",
              "Commercial invoices and certificates of origin",
              "Agency agreements and partnership deeds",
            ],
          },
        ],
      },
      {
        title: "A Triple-Verified Authentication Process",
        items: [
          "Home country verification",
          "Qatar Embassy/Consulate attestation",
          "Final MOFA legalisation in Qatar",
        ],
      },
    ],
    whyUs: [
      "Zero-error pre-verification",
      "Strict confidentiality",
      "Priority tracks for urgent visas and contracts",
    ],
    ctaTitle: "Ready to Authenticate Your Future?",
    ctaBody: "Partner with Venture Visionary for reliable attestation services in Doha.",
    primaryCta: "Initiate Your Attestation Request",
  }),
  svc({
    cat: cat.pro,
    slug: "company-renewals",
    title: "Company Renewals",
    shortDesc:
      "Proactive CR, Trade License, and Establishment Card renewals to keep your company fully compliant.",
    eyebrow: "Corporate PRO",
    headline: "Uninterrupted Momentum. Absolute Compliance.",
    subheadline:
      "Protect your business standing with precision-managed Commercial Registration and Trade License renewals.",
    overviewTitle: "Beyond Expiry: Why Timely Renewal Matters",
    overview:
      "An expired license risks bank accounts, employee visas, and legal standing. We monitor deadlines and execute renewals with MOCI and related authorities before issues become critical.",
    benefits: [
      "Proactive expiry monitoring",
      "Unified CR, Trade License, and Establishment Card renewals",
      "Zero-bureaucracy submissions",
      "Banking continuity with updated documents",
      "Audit-ready digital certificate storage",
    ],
    sections: [
      {
        title: "Our Renewal Spectrum",
        groups: [
          {
            title: "Core Renewals",
            items: [
              "Commercial Registration renewal",
              "Trade License and signage renewal",
              "Establishment Card and Chamber membership",
              "Sector-specific regulatory approvals",
            ],
          },
        ],
      },
      {
        title: "Renewal Roadmap",
        items: [
          "Compliance audit for fines and gaps",
          "Submission and fee payment via PRO network",
          "Physical and digital delivery of renewed licenses",
        ],
      },
    ],
    whyUs: [
      "Transparent pricing with no hidden government fee markups",
      "Strategic advice during renewal for activity optimisation",
      "Dedicated account manager for all renewals",
    ],
    ctaTitle: "Never Miss a Deadline Again",
    ctaBody: "Renew your license with confidence and protect your legal standing in Doha.",
    primaryCta: "Initiate My Renewal Today",
  }),
  svc({
    cat: cat.pro,
    slug: "share-transfer",
    title: "Share Transfer",
    shortDesc:
      "Handle partner changes, company sales, and shareholding restructuring with full MOCI and MOJ compliance.",
    eyebrow: "Corporate PRO",
    headline: "Seamless Transitions. Secure Legacy.",
    subheadline:
      "Whether adding partners or executing a full company sale, we manage share transfers with compliance and discretion.",
    overview:
      "Shareholding changes in Qatar require multi-layered approvals from MOCI, the Ministry of Justice, and often taxation authorities. We streamline the journey for incoming investors and outgoing partners.",
    benefits: [
      "MOCI AOA amendment mastery",
      "Tax documentation support",
      "Clear liability settlement for outgoing partners",
      "End-to-end notarisation coordination",
      "Confidential corporate restructuring",
    ],
    sections: [
      {
        title: "Transfer & Sale Services",
        items: [
          "Partial or full share transfers",
          "Company sale and acquisition facilitation",
          "Amended AOA, SPA, and board resolutions",
          "CR/Trade License updates and post-transfer compliance",
        ],
      },
      {
        title: "Secure 4-Step Transition",
        items: [
          "Drafting and resolution",
          "Government approval",
          "Notary authentication",
          "License issuance and record synchronisation",
        ],
      },
    ],
    whyUs: [
      "Tax-efficient structural consulting",
      "Dedicated PRO filings",
      "Banking and visa continuity during transition",
    ],
    ctaTitle: "Ready to Evolve Your Business Structure?",
    ctaBody: "Contact us for a private consultation on your share transfer requirements.",
    primaryCta: "Initiate Your Transfer Process",
  }),
  svc({
    cat: cat.pro,
    slug: "conversion-to-100-percent-foreign-wll",
    title: "Conversion to 100% Foreign WLL",
    shortDesc:
      "Restructure an existing partnership company into a 100% foreign-owned WLL under Qatar’s investment law.",
    eyebrow: "Corporate PRO",
    headline: "Your Business. Your Vision. 100% Your Ownership.",
    subheadline:
      "Break free from mandatory local partnerships and convert your existing WLL into a 100% foreign-owned entity.",
    overview:
      "Following Investment Law No. 1 of 2019, most commercial sectors permit 100% foreign equity. We navigate the conversion with MOCI while ensuring a clean, compliant exit from local partnership structures.",
    benefits: [
      "Full equity and profit control",
      "Simplified decision-making without partner signatures",
      "Direct asset ownership",
      "Cleaner exit and sale strategy",
      "Sovereign independence with international identity",
    ],
    sections: [
      {
        title: "The Conversion Process",
        items: [
          "Activity verification for 100% ownership eligibility",
          "MOCI foreign investment petition",
          "Share transfer from local partner",
          "AOA amendment and notarisation",
          "CR and Trade License re-issuance",
        ],
      },
      {
        title: "Specialised Services",
        items: [
          "Eligibility feasibility audit",
          "Local partner exit negotiation",
          "Tax clearance support",
          "Banking and labour file updates",
        ],
      },
    ],
    whyUs: [
      "Deep insight into approved sectors",
      "Discreet partner-transition handling",
      "Turnkey execution from audit to stamped CR",
    ],
    ctaTitle: "Ready to Take Full Control of Your Future?",
    ctaBody: "Request a confidential assessment of your conversion eligibility.",
    primaryCta: "Initiate My 100% Ownership Review",
  }),
  svc({
    cat: cat.pro,
    slug: "company-liquidation",
    title: "Company Liquidation",
    shortDesc:
      "Dissolve your Qatar company cleanly with tax clearance, labour cancellations, and official strike-off.",
    eyebrow: "Corporate PRO",
    headline: "Strategic Closure. Absolute Compliance.",
    subheadline:
      "Navigate corporate dissolution with zero legal residue, protecting future ventures and personal reputation.",
    overview:
      "Liquidation in Qatar involves MOCI, the General Tax Authority, and the Ministry of Labour. We settle liabilities, obtain clearances, and strike the company from the register with full compliance.",
    benefits: [
      "Risk mitigation against future claims",
      "Tax clearance mastery",
      "Visa and labour file cancellation",
      "Liquidator coordination",
      "Reputation shielding for future GCC ventures",
    ],
    sections: [
      {
        title: "Our Liquidation Ecosystem",
        groups: [
          {
            title: "Lifecycle Management",
            items: [
              "Board resolution and liquidator appointment",
              "Public gazetting and creditor notices",
              "Final accounts and tax settlement",
              "CR, Trade License, and Establishment Card cancellation",
            ],
          },
        ],
      },
    ],
    whyUs: [
      "Complex and solvent liquidation expertise",
      "Unified multi-agency PRO network",
      "Future-oriented clean exit planning",
    ],
    ctaTitle: "Ready to Secure a Clean Corporate Exit?",
    ctaBody: "Request a confidential liquidation assessment for your company.",
    primaryCta: "Initiate Your Liquidation Strategy",
  }),
  svc({
    cat: cat.pro,
    slug: "company-classification",
    title: "Company Classification",
    shortDesc:
      "Obtain classification certificates to bid on Ashghal, Kahramaa, and major government tenders.",
    eyebrow: "Corporate PRO",
    headline: "Elevate Your Status. Access Qatar’s Largest Projects.",
    subheadline:
      "Secure Company Classification Certificates required for high-value government tenders.",
    overview:
      "Classification by the Ministry of Finance evaluates financial strength, technical expertise, and past performance — your ticket to Vision 2030 projects.",
    benefits: [
      "Direct government tender eligibility",
      "Pre-qualified market authority",
      "Higher-tier positioning for larger contracts",
      "Stronger credibility vs competitors",
      "Expansion readiness for industrial sectors",
    ],
    sections: [
      {
        title: "Classification Ecosystem",
        items: [
          "Technical and financial audit",
          "Contractor, supplier, and service-provider categories",
          "Mowazi portal application management",
          "Renewals and grade upgrades",
        ],
      },
    ],
    whyUs: [
      "Tender-world expertise",
      "Zero-friction document engineering",
      "Financial intelligence with auditors",
    ],
    ctaTitle: "Ready to Bid on Qatar’s Biggest Projects?",
    ctaBody: "Partner with us to unlock your company’s tender potential.",
    primaryCta: "Initiate My Classification Audit",
  }),
  svc({
    cat: cat.pro,
    slug: "articles-of-association-amendment",
    title: "Articles of Association Amendment",
    shortDesc:
      "Amend your company AOA for capital, ownership, activities, name, or management changes.",
    eyebrow: "Corporate PRO",
    headline: "Adapt. Restructure. Excel.",
    subheadline:
      "Keep your legal foundation aligned with growth through precise AOA amendments and notarisation.",
    overview:
      "Any change to your corporate DNA requires formal AOA amendment. We draft resolutions and secure Ministry of Justice notarisation without operational friction.",
    benefits: [
      "Legal accuracy under Qatar Commercial Companies Law",
      "Multi-agency approval handling",
      "Direct MOJ notary coordination",
      "Banking and visa continuity",
      "Confidential handling of sensitive changes",
    ],
    sections: [
      {
        title: "Amendment Spectrum",
        items: [
          "Capital restructuring",
          "Ownership and management shifts",
          "Name and activity changes",
          "Registered address and fiscal-year updates",
        ],
      },
    ],
    whyUs: [
      "Expert bilingual legal drafting",
      "Rapid local-network turnaround",
      "Group-wide license alignment checks",
    ],
    ctaTitle: "Ready to Update Your Corporate Framework?",
    ctaBody: "Partner with Venture Visionary for a seamless AOA amendment process.",
    primaryCta: "Initiate My AOA Amendment",
  }),
  svc({
    cat: cat.pro,
    slug: "add-or-remove-activities",
    title: "Add or Remove Activities",
    shortDesc:
      "Modify commercial activities on your CR with MOCI approvals and sector clearances.",
    eyebrow: "Corporate PRO",
    headline: "Evolve Your Scope. Capture New Markets.",
    subheadline:
      "Don’t let an outdated license limit growth. Add, remove, or optimise business activities with regulatory precision.",
    overview:
      "We manage activity modifications with MOCI and external regulators so your Commercial Registration reflects real operations and tender eligibility.",
    benefits: [
      "Strategic ISIC activity selection",
      "External ministry NOC liaison",
      "Rapid multi-agency approvals",
      "Unified CR and Chamber updates",
      "Tender readiness for new scopes",
    ],
    sections: [
      {
        title: "Modification Spectrum",
        items: [
          "Adding new activities",
          "Removing and optimising activities",
          "Sector approvals for health, engineering, education, tech, and media",
        ],
      },
    ],
    whyUs: [
      "Pre-verification to prevent rejection",
      "Holistic visa and insurance impact checks",
      "Turnkey execution to updated stamped licenses",
    ],
    ctaTitle: "Ready to Re-Engineer Your Business Potential?",
    ctaBody: "Request an activity review and expand your commercial scope.",
    primaryCta: "Initiate My Activity Review",
  }),
  svc({
    cat: cat.pro,
    slug: "legal-contract-drafting",
    title: "Legal Contract Drafting",
    shortDesc:
      "Bilingual, enforceable commercial contracts aligned with Qatari law for high-stakes deals.",
    eyebrow: "Corporate PRO",
    headline: "Ironclad Agreements. Absolute Protection.",
    subheadline:
      "Engineer legal frameworks that protect your interests and prevent disputes before they arise.",
    overview:
      "We draft shareholders’ agreements, JV contracts, SLAs, NDAs, employment contracts, and leases that are commercially sound and enforceable in Qatar.",
    benefits: [
      "Enforceability under Civil and Commercial Codes",
      "Hidden liability insulation",
      "Arabic/English bilingual excellence",
      "Bespoke drafting beyond generic templates",
      "Clear language that reduces litigation risk",
    ],
    sections: [
      {
        title: "Our Drafting Spectrum",
        items: [
          "Corporate and structural agreements",
          "Commercial and operational contracts",
          "Employment and executive contracts",
          "Real estate and leasing agreements",
        ],
      },
    ],
    whyUs: [
      "Strategic discretion on high-value negotiations",
      "Local insight with global corporate standards",
      "Support through notarisation and filing",
    ],
    ctaTitle: "Ready to Secure Your Next Big Deal?",
    ctaBody: "Trust Venture Visionary to draft agreements that empower growth.",
    primaryCta: "Initiate My Drafting Request",
  }),
  svc({
    cat: cat.pro,
    slug: "power-of-attorney",
    title: "Power of Attorney",
    shortDesc:
      "Draft and notarise POA mandates for corporate, property, and legal representation in Qatar.",
    eyebrow: "Corporate PRO",
    headline: "Presence. Authority. Absolute Trust.",
    subheadline:
      "Ensure business and personal interests never pause with precision-drafted Power of Attorney documents.",
    overview:
      "A POA authorises a trusted agent to act on your behalf before banks, ministries, and courts. We engineer documents recognised by the Ministry of Justice and Qatari institutions.",
    benefits: [
      "Operational continuity while abroad",
      "Custom general or special POA scope",
      "Bilingual Arabic/English authority",
      "MOJ formatting alignment",
      "Risk control with clear limitations",
    ],
    sections: [
      {
        title: "Our POA Portfolio",
        items: [
          "Corporate POA for CR and banking",
          "Property and asset POA",
          "Legal and judicial POA",
          "General POA for broad representation",
        ],
      },
    ],
    whyUs: [
      "Cross-border attestation expertise",
      "Fast-track drafting and notarisation",
      "AOA compatibility checks",
    ],
    ctaTitle: "Ready to Delegate with Confidence?",
    ctaBody: "Partner with us for secure, professionally drafted POA services.",
    primaryCta: "Initiate My POA Drafting",
  }),
  svc({
    cat: cat.pro,
    slug: "annual-corporate-pro-package",
    title: "Annual Corporate PRO Service Package",
    shortDesc:
      "Year-round PRO coverage for visas, renewals, government filings, and compliance monitoring.",
    eyebrow: "Corporate PRO",
    headline: "Your Dedicated Government Relations Desk in Qatar",
    subheadline:
      "Outsource day-to-day PRO work to a dedicated team that keeps your company compliant all year.",
    overview:
      "Our annual PRO package covers immigration, licensing renewals, document submissions, and ministerial follow-ups — so your management team stays focused on growth.",
    benefits: [
      "Dedicated PRO relationship manager",
      "Visa and labour file handling",
      "License and CR renewal support",
      "Priority government submissions",
      "Predictable annual pricing",
    ],
    sections: [
      {
        title: "What’s Included",
        items: [
          "Visa processing and renewals",
          "Establishment Card and labour coordination",
          "CR and Trade License renewal support",
          "Document attestation coordination",
          "Ongoing compliance reminders",
        ],
      },
    ],
    whyUs: [
      "One accountable PRO team",
      "Transparent package pricing",
      "Fast response on urgent filings",
    ],
    ctaTitle: "Ready for Year-Round PRO Coverage?",
    ctaBody: "Ask for an annual PRO package tailored to your company size and filing volume.",
    primaryCta: "Request PRO Package Details",
  }),
];

services.push(...pro);

const hr = [
  svc({
    cat: cat.hr,
    slug: "recruitment-services",
    title: "Recruitment Services",
    shortDesc:
      "Precision recruitment connecting your enterprise with top local and international talent in Qatar.",
    eyebrow: "HR Services",
    headline: "Architecting Elite Teams. Powering Your Vision.",
    subheadline:
      "Venture Visionary delivers recruitment solutions that align talent with Qatar’s market demands and your culture.",
    overview:
      "We combine local market intelligence with a global reach to identify, vet, and secure specialists and leaders who transform the business — not just fill roles.",
    benefits: [
      "Multi-layered candidate vetting",
      "Qatarization support",
      "Global talent pipeline",
      "Reduced time-to-hire",
      "Credential and background verification",
    ],
    sections: [
      {
        title: "Our Recruitment Ecosystem",
        items: [
          "Executive and C-suite search",
          "Technical and engineering talent",
          "Hospitality and service excellence teams",
          "Bulk manpower solutions with labour compliance",
        ],
      },
    ],
    whyUs: [
      "End-to-end onboarding with PRO and visa support",
      "Salary benchmarking insights",
      "Absolute discretion on senior hires",
    ],
    ctaTitle: "Ready to Onboard Your Next Game-Changer?",
    ctaBody: "Partner with us to find the right talent for your Qatar operations.",
    primaryCta: "Initiate a Talent Search",
  }),
  svc({
    cat: cat.hr,
    slug: "outsourcing-services",
    title: "Outsourcing Services",
    shortDesc:
      "Strategic BPO for PRO, payroll, HR, and back-office support so you can focus on growth.",
    eyebrow: "HR Services",
    headline: "Delegate the Complexity. Focus on the Vision.",
    subheadline:
      "Scale without overhead through high-performance outsourcing tailored to Qatari corporate goals.",
    overview:
      "We take over critical back-office pillars — payroll, PRO, HR, and administration — so executives can focus on market expansion.",
    benefits: [
      "Significant overhead reduction",
      "Instant specialised talent access",
      "Regulatory compliance shield",
      "On-demand scalability",
      "Zero day-to-day management friction",
    ],
    sections: [
      {
        title: "Outsourcing Ecosystem",
        items: [
          "Managed PRO and government liaison",
          "Financial and payroll outsourcing with WPS",
          "HR and manpower outsourcing",
          "Administrative and back-office support",
        ],
      },
    ],
    whyUs: [
      "Institutional-grade data security",
      "On-ground Doha intelligence",
      "365-day operational continuity",
    ],
    ctaTitle: "Ready to Reclaim Your Strategic Focus?",
    ctaBody: "Request an outsourcing proposal that drives your vision forward.",
    primaryCta: "Request an Outsourcing Proposal",
  }),
  svc({
    cat: cat.hr,
    slug: "executive-search-headhunting",
    title: "Executive Search & Headhunting",
    shortDesc:
      "Confidential C-suite and board search for transformative leaders ready for Qatar’s market.",
    eyebrow: "HR Services",
    headline: "Visionary Leadership. Secured.",
    subheadline:
      "Connect your boardroom with world-class C-suite talent through research-driven executive search.",
    overview:
      "We specialise in headhunting passive leaders who can navigate GCC complexity — with discretion, cultural alignment, and rigorous assessment.",
    benefits: [
      "Access to the invisible talent market",
      "GCC readiness and cultural alignment",
      "Absolute confidentiality",
      "Risk-insulated hiring with deep references",
      "Strategic succession support",
    ],
    sections: [
      {
        title: "Search Ecosystem",
        items: [
          "C-suite appointments",
          "Board and non-executive directors",
          "Functional leadership search",
          "International relocation and repatriation",
        ],
      },
    ],
    whyUs: [
      "Executive compensation intelligence",
      "End-to-end facilitation through onboarding",
      "Long-term placement success guarantee",
    ],
    ctaTitle: "Ready to Secure Your Organisation’s Future?",
    ctaBody: "Initiate a confidential search that transforms your leadership bench.",
    primaryCta: "Initiate a Confidential Search",
  }),
  svc({
    cat: cat.hr,
    slug: "employer-of-record-eor",
    title: "Employer of Record Services",
    shortDesc:
      "Hire in Qatar without a local entity — we employ your team while you retain management control.",
    eyebrow: "HR Services",
    headline: "Hire in Qatar. No Entity Required. Total Compliance.",
    subheadline:
      "Expand into Qatar in days, not months, with Venture Visionary as your Employer of Record.",
    overview:
      "We handle visas, labour contracts, payroll, and tax compliance as legal employer while your team works exclusively for you.",
    benefits: [
      "Rapid market entry without company registration",
      "Zero entity overhead",
      "Full labour and WPS compliance shield",
      "IP protection clauses",
      "Seamless later transition to your own CR",
    ],
    sections: [
      {
        title: "EOR Ecosystem",
        items: [
          "Compliant onboarding and visas",
          "Managed payroll and benefits",
          "Tax and statutory compliance",
          "Ongoing HR and employee relations support",
        ],
      },
    ],
    whyUs: [
      "Professional brand representation to employees",
      "Transparent monthly invoicing",
      "Fast visa processing via established quotas",
    ],
    ctaTitle: "Ready to Deploy Your Team in Doha?",
    ctaBody: "Request a flexible, secure EOR proposal for Qatar.",
    primaryCta: "Initiate My EOR Proposal",
  }),
  svc({
    cat: cat.hr,
    slug: "offshore-contract-staffing",
    title: "Offshore Contract Staffing",
    shortDesc:
      "Build dedicated offshore teams for tech, finance, and support while retaining operational control.",
    eyebrow: "HR Services",
    headline: "Global Talent. Local Impact. Optimised Costs.",
    subheadline:
      "Scale your Doha headquarters with dedicated high-performance teams in global talent hubs.",
    overview:
      "Unlike traditional outsourcing, offshore staff work exclusively for your enterprise — integrated into your workflows, supported by our managed infrastructure.",
    benefits: [
      "Significant labour and overhead savings",
      "Access to niche global expertise",
      "Full operational control of KPIs",
      "Rapid scalability",
      "24/7 business continuity via time zones",
    ],
    sections: [
      {
        title: "Offshore Ecosystem",
        items: [
          "Technology and development teams",
          "Finance and back-office specialists",
          "Digital marketing and creative talent",
          "Multilingual customer success teams",
        ],
      },
    ],
    whyUs: [
      "Institutional-grade security and NDAs",
      "Cultural alignment training for Qatar leadership",
      "Transparent per-seat pricing",
    ],
    ctaTitle: "Ready to Build Your Global Workforce?",
    ctaBody: "Start an offshore strategy session tailored to your Doha operations.",
    primaryCta: "Initiate an Offshore Strategy Session",
  }),
];

services.push(...hr);

const ip = [
  svc({
    cat: cat.ip,
    slug: "trademark-registration",
    title: "Trademark Registration",
    shortDesc:
      "Register and protect your brand name and logo with MOCI trademark filing in Qatar.",
    eyebrow: "Intellectual Property",
    headline: "Own Your Identity. Protect Your Legacy.",
    subheadline:
      "Fortify logos, brand names, and slogans against infringement with elite trademark registration.",
    overview:
      "Without MOCI registration, your brand remains vulnerable. We manage search, filing, publication, and certification to turn creative identity into an enforceable asset.",
    benefits: [
      "Exclusive ownership in your industry",
      "Asset appreciation for franchising and exits",
      "Legal enforcement against counterfeiters",
      "Global priority base for international filings",
      "Customs protection potential",
    ],
    sections: [
      {
        title: "Our IP Ecosystem",
        items: [
          "Comprehensive trademark search",
          "Filing and Nice Classification guidance",
          "Publication and opposition management",
          "Final certification and renewals",
          "Portfolio advisory for multi-brand firms",
        ],
      },
    ],
    whyUs: [
      "Zero-margin-for-error filing",
      "Bilingual Arabic/English excellence",
      "Turnkey execution to stamped certificate",
    ],
    ctaTitle: "Ready to Formalise Your Brand’s Authority?",
    ctaBody: "Initiate a trademark search and protect your brand in Doha.",
    primaryCta: "Initiate My Trademark Search",
  }),
  svc({
    cat: cat.ip,
    slug: "trademark-search",
    title: "Trademark Search",
    shortDesc:
      "Clear your brand path with identical, phonetic, and classification trademark searches.",
    eyebrow: "Intellectual Property",
    headline: "Clear the Path. Secure Your Identity.",
    subheadline:
      "Get granular trademark intelligence before you invest in registration fees.",
    overview:
      "In Qatar’s first-to-file system, uniqueness matters. Our search identifies conflicts that could trigger rejection or opposition — saving time and capital.",
    benefits: [
      "Risk mitigation for confusingly similar marks",
      "Capital efficiency on filing fees",
      "Faster registration timelines",
      "Nice Classification precision",
      "Baseline data for Madrid/international filings",
    ],
    sections: [
      {
        title: "Search Ecosystem",
        items: [
          "Preliminary identical search",
          "Phonetic and similarity analysis",
          "Nice Classification audit",
          "Executive clearance report with success probability",
        ],
      },
    ],
    whyUs: [
      "Bilingual Arabic/English conflict analysis",
      "Zero-bureaucracy search protocols",
      "Strategic workarounds when conflicts appear",
    ],
    ctaTitle: "Ready to Validate Your Brand’s Identity?",
    ctaBody: "Request comprehensive trademark search intelligence.",
    primaryCta: "Request a Comprehensive Search",
  }),
  svc({
    cat: cat.ip,
    slug: "copyright-registration",
    title: "Copyright Registration",
    shortDesc:
      "Register software, creative works, and corporate content for enforceable copyright protection.",
    eyebrow: "Intellectual Property",
    headline: "Your Originality. Your Ownership. Your Legacy.",
    subheadline:
      "Protect intellectual labour from unauthorised use with formal copyright registration in Qatar.",
    overview:
      "Formal MOCI registration creates an indisputable public record of ownership — essential for litigation, licensing, and commercial control.",
    benefits: [
      "Prerequisite strength for infringement actions",
      "Asset valuation and licensing potential",
      "Berne Convention recognition leverage",
      "Commercial control of reproduction and distribution",
      "Deterrence against plagiarism",
    ],
    sections: [
      {
        title: "Copyright Portfolio",
        items: [
          "Software and digital assets",
          "Literary and scientific works",
          "Visual and audio arts",
          "Corporate internal training and databases",
        ],
      },
    ],
    whyUs: [
      "Technical expertise for complex assets",
      "Absolute confidentiality",
      "Bilingual documentation for authorities",
    ],
    ctaTitle: "Ready to Secure Your Intellectual Property?",
    ctaBody: "Initiate copyright filing with Qatar IP specialists.",
    primaryCta: "Initiate My Copyright Filing",
  }),
  svc({
    cat: cat.ip,
    slug: "patent-registration",
    title: "Patent Registration",
    shortDesc:
      "Protect inventions and technical innovations with patent filing and IP advisory in Qatar.",
    eyebrow: "Intellectual Property",
    headline: "Protect Innovation. Monetise Invention.",
    subheadline:
      "Secure patent protection for technical inventions with expert filing guidance and IP strategy.",
    overview:
      "We help inventors and technology companies assess patentability, prepare filings, and navigate protection strategies in Qatar and relevant international pathways.",
    benefits: [
      "Exclusive commercial rights for eligible inventions",
      "Stronger investor and partner confidence",
      "Licensing and monetisation potential",
      "Competitive barrier against copycats",
      "Strategic IP portfolio building",
    ],
    sections: [
      {
        title: "How We Support Patent Filings",
        items: [
          "Patentability assessment support",
          "Documentation and filing coordination",
          "Coordination with technical specialists",
          "Portfolio and commercialisation advisory",
        ],
      },
    ],
    whyUs: [
      "Innovation-focused IP guidance",
      "Confidential handling of technical disclosures",
      "Integrated support with company formation and QSTP setups",
    ],
    ctaTitle: "Ready to Protect Your Invention?",
    ctaBody: "Speak with our IP team about patent registration strategy.",
    primaryCta: "Consult an IP Specialist",
  }),
];

services.push(...ip);

const support = [
  svc({
    cat: cat.support,
    slug: "local-qatari-sponsorship",
    title: "Local Qatari Sponsorship",
    shortDesc:
      "Secure vetted Qatari partners with protective legal agreements for mainland market entry.",
    eyebrow: "Support Services",
    headline: "Local Presence. Global Protection. Total Control.",
    subheadline:
      "Connect with prestigious Qatari sponsors while retaining operational and financial authority through ironclad agreements.",
    overview:
      "For activities still requiring a 51% Qatari partner, we redefine sponsorship with professional partners and legal architecture that protects capital, profits, and control.",
    benefits: [
      "100% operational control via structured agreements",
      "Protected profit-sharing arrangements",
      "Vetted partner network",
      "Asset insulation for IP and equipment",
      "Seamless exit strategy planning",
    ],
    sections: [
      {
        title: "Partnership Models",
        items: [
          "Corporate sponsorship with Qatari entities",
          "Individual professional sponsorship",
          "Strategic local participation for market access",
        ],
      },
      {
        title: "Protective Shield",
        items: [
          "Management agreements",
          "Profit distribution agreements",
          "Power of Attorney for government representation",
        ],
      },
    ],
    whyUs: [
      "Zero hidden sponsorship fees",
      "Enforceable Commercial Law structuring",
      "Long-term relationship and renewal guardianship",
    ],
    ctaTitle: "Ready to Enter the Qatari Market with Confidence?",
    ctaBody: "Request a partnership briefing tailored to your industry.",
    primaryCta: "Initiate My Partnership Briefing",
  }),
  svc({
    cat: cat.support,
    slug: "corporate-sponsorship",
    title: "Corporate Sponsorship",
    shortDesc:
      "Institutional-grade sponsorship via Qatari corporate entities for continuity and control.",
    eyebrow: "Support Services",
    headline: "Institutional Stability. Absolute Equity Protection.",
    subheadline:
      "Replace individual sponsorship risk with corporate partners built for continuity and professionalism.",
    overview:
      "Corporate sponsorship partners you with a Qatari-owned legal entity rather than an individual — delivering succession stability, credibility, and stronger governance.",
    benefits: [
      "Continuous succession without personal disruption risk",
      "100% operational autonomy for the investor",
      "Stronger tender and banking credibility",
      "Reduced interference risk",
      "Streamlined exit and restructuring protocols",
    ],
    sections: [
      {
        title: "Corporate Sponsorship Ecosystem",
        items: [
          "Master service agreements",
          "Full management control in AOA",
          "Dividend protection frameworks",
        ],
      },
    ],
    whyUs: [
      "Vetted high-standing corporate entities",
      "Turnkey compliance and renewals",
      "Transparent fixed annual service fees",
    ],
    ctaTitle: "Ready to Upgrade to Institutional-Grade Security?",
    ctaBody: "Request a confidential briefing on corporate sponsorship models.",
    primaryCta: "Initiate My Corporate Partner Briefing",
  }),
  svc({
    cat: cat.support,
    slug: "compliance-management",
    title: "Compliance Management",
    shortDesc:
      "Continuous governance across licensing, tax, labour, UBO, and AML requirements in Qatar.",
    eyebrow: "Support Services",
    headline: "Navigate Complexity with Absolute Certainty.",
    subheadline:
      "Shield your enterprise from penalties with elite compliance oversight across Qatar’s regulatory landscape.",
    overview:
      "We act as your external compliance officer — managing licenses, tax standing, labour files, and filings so you can scale with peace of mind.",
    benefits: [
      "Proactive penalty prevention",
      "Continuous license integrity",
      "Enhanced tender eligibility",
      "Financial and tax alignment",
      "Operational peace of mind",
    ],
    sections: [
      {
        title: "360-Degree Compliance Ecosystem",
        items: [
          "Statutory and licensing compliance",
          "Fiscal and tax governance",
          "Labour and workforce compliance",
          "AML and UBO filings",
        ],
      },
    ],
    whyUs: [
      "Zero-block operational goal",
      "Direct ministry liaison",
      "Proactive digital monitoring 90 days before expiry",
    ],
    ctaTitle: "Ready to De-Risk Your Qatari Operations?",
    ctaBody: "Initiate a corporate health check before gaps become penalties.",
    primaryCta: "Audit My Compliance Status",
  }),
  svc({
    cat: cat.support,
    slug: "iso-certification",
    title: "ISO Certification",
    shortDesc:
      "Gap analysis, documentation, and certification management for ISO 9001, 14001, 45001, and more.",
    eyebrow: "Support Services",
    headline: "Standardise Your Success. Globalise Your Brand.",
    subheadline:
      "Elevate operations to international standards and unlock prestigious tender eligibility.",
    overview:
      "We streamline the journey from gap analysis to final audit so your organisation achieves ISO certification with minimal operational friction.",
    benefits: [
      "Tender dominance for prerequisite certifications",
      "Operational efficiency and waste reduction",
      "Global credibility with partners",
      "Systematic risk mitigation",
      "Culture of continuous improvement",
    ],
    sections: [
      {
        title: "Certification Portfolio",
        items: [
          "ISO 9001 Quality Management",
          "ISO 14001 Environmental Management",
          "ISO 45001 Occupational Health & Safety",
          "ISO 27001 Information Security",
          "ISO 22000 Food Safety Management",
        ],
      },
    ],
    whyUs: [
      "Turnkey documentation and SOPs",
      "Industry-specific implementation",
      "Fast-track support for tender deadlines",
    ],
    ctaTitle: "Ready to Standardise Your Growth?",
    ctaBody: "Initiate an ISO gap analysis with our quality team.",
    primaryCta: "Initiate My ISO Gap Analysis",
  }),
  svc({
    cat: cat.support,
    slug: "icv-certification",
    title: "ICV Certification",
    shortDesc:
      "Optimise and certify In-Country Value scores for QatarEnergy and national procurement advantage.",
    eyebrow: "Support Services",
    headline: "Win Bigger Tenders. Boost Your Local Impact.",
    subheadline:
      "Position your business to win high-value contracts with elite ICV certification consultancy.",
    overview:
      "Your ICV score is decisive in energy and government procurement. We calculate, optimise, and certify local contribution for national contracts.",
    benefits: [
      "Improved tender evaluation ranking",
      "Access to national energy and infrastructure projects",
      "Supply-chain transparency",
      "Alignment with Vision 2030",
      "Procurement optimisation insights",
    ],
    sections: [
      {
        title: "ICV Certification Ecosystem",
        items: [
          "Baseline data assessment",
          "ICV improvement planning",
          "Evidence and portal documentation",
          "Independent certifier liaison",
        ],
      },
    ],
    whyUs: [
      "Energy-sector Tawteen insight",
      "Zero-bureaucracy portal management",
      "Alignment with tax, audit, and WPS records",
    ],
    ctaTitle: "Ready to Lead in Qatar’s Procurement Market?",
    ctaBody: "Initiate your ICV assessment and certify your local value.",
    primaryCta: "Initiate My ICV Assessment",
  }),
  svc({
    cat: cat.support,
    slug: "business-center",
    title: "Business Center",
    shortDesc:
      "MOCI-compliant serviced offices, coworking, and virtual office solutions in Doha.",
    eyebrow: "Support Services",
    headline: "Prime Address. Prestigious Space. Immediate Presence.",
    subheadline:
      "Launch from a fully compliant business centre and start operating in minutes, not months.",
    overview:
      "Our business centre solutions combine prestigious address, administrative support, and licensing-compliant lease documentation for CR and Trade License issuance.",
    benefits: [
      "100% licensing-compliant addresses",
      "Zero fit-out capital expenditure",
      "Reception, meeting rooms, and IT support",
      "Flexible scalability",
      "Prime Doha positioning",
    ],
    sections: [
      {
        title: "Office Ecosystem",
        items: [
          "Private executive offices",
          "Dedicated coworking desks",
          "Virtual office solutions",
          "Meeting and boardrooms on demand",
        ],
      },
    ],
    whyUs: [
      "Immediate onboarding with MOCI-ready lease docs",
      "All-inclusive transparent pricing",
      "Networking with investors and founders",
    ],
    ctaTitle: "Ready to Elevate Your Corporate Presence?",
    ctaBody: "Book a private tour or view membership plans today.",
    primaryCta: "Book a Private Tour",
  }),
  svc({
    cat: cat.support,
    slug: "gate-pass-services",
    title: "Gate Pass Services",
    shortDesc:
      "Fast security clearances and gate passes for industrial, energy, and port zones in Qatar.",
    eyebrow: "Support Services",
    headline: "Seamless Access. Uninterrupted Operations.",
    subheadline:
      "Secure rapid, compliant access for personnel, vehicles, and equipment to restricted Qatari zones.",
    overview:
      "We manage gate pass and security clearances for Ras Laffan, Mesaieed, Dukhan, ports, and major project sites — so your team focuses on execution.",
    benefits: [
      "Rapid deployment and reduced downtime",
      "Complex compliance mastery",
      "Unified fleet and personnel clearances",
      "CID and safety-certification coordination",
      "Proactive renewal management",
    ],
    sections: [
      {
        title: "Access Portfolio",
        items: [
          "QatarEnergy industrial zone access",
          "Port and maritime clearances",
          "Construction and infrastructure site passes",
          "Specialised personnel security clearances",
        ],
      },
    ],
    whyUs: [
      "Zero-friction logistics mindset",
      "Updated industrial security knowledge",
      "Turnkey document-to-pass delivery",
    ],
    ctaTitle: "Ready to Unlock Your Project Site?",
    ctaBody: "Initiate your access request with our logistics specialists.",
    primaryCta: "Initiate My Access Request",
  }),
];

services.push(...support);

services.push(
  svc({
    cat: cat.other,
    slug: "business-setup-serbia",
    title: "Business Setup in Serbia",
    shortDesc:
      "Global business setup support for entrepreneurs expanding beyond Qatar into Serbia.",
    eyebrow: "Global Business Setup",
    headline: "Expand Beyond Qatar with Confident Global Setup",
    subheadline:
      "Explore company formation support in Serbia as part of Venture Visionary’s global business setup advisory.",
    overview:
      "For entrepreneurs seeking international expansion, we provide guided support for business setup pathways in Serbia — from structure selection to documentation readiness — coordinated with your Qatar base.",
    benefits: [
      "Strategic market-entry advisory",
      "Entity structure guidance",
      "Documentation readiness support",
      "Cross-border coordination with your Qatar operations",
      "Dedicated consultant for expansion planning",
    ],
    sections: [
      {
        title: "How We Help",
        items: [
          "Initial feasibility consultation",
          "Company structure recommendations",
          "Document checklist and preparation guidance",
          "Coordination with trusted local partners",
        ],
      },
    ],
    whyUs: [
      "Qatar-rooted advisors with global expansion mindset",
      "Transparent process and communication",
      "End-to-end coordination support",
    ],
    ctaTitle: "Planning Business Setup in Serbia?",
    ctaBody: "Talk to our team about global company formation options.",
    primaryCta: "Get Free Consultation",
  })
);

const out = `import type { BusinessService } from "./types";
import { businessServiceCategories } from "./types";

export { businessServiceCategories };
export type { BusinessService, BusinessServiceSection } from "./types";

export const businessServices: BusinessService[] = ${JSON.stringify(services, null, 2)};

export function getBusinessService(slug: string) {
  return businessServices.find((service) => service.slug === slug);
}

export function getBusinessServicesByCategory(category: BusinessService["category"]) {
  return businessServices.filter((service) => service.category === category);
}

export function getAllBusinessServiceSlugs() {
  return businessServices.map((service) => service.slug);
}
`;

const target = path.join("src", "data", "business-services", "catalog.ts");
fs.writeFileSync(target, out);
console.log("wrote", target, "services:", services.length);
