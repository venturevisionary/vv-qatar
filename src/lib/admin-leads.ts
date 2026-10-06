import type {
  CallbackRequest,
  ContactInquiry,
  EligibilitySubmission,
  NewsletterSubscriber,
} from "@prisma/client";

export type LeadSource =
  | "contact"
  | "popup"
  | "intake"
  | "business"
  | "eligibility"
  | "callback"
  | "newsletter";

export type LeadStatusValue = "NEW" | "CONTACTED" | "CONVERTED" | "CLOSED";

export type LeadApiKind = "contact" | "eligibility" | "callback" | "newsletter";

export type LeadAssessment = {
  score: number;
  tier: string;
  tierLabel: string;
  headline: string;
  pathway: string;
  strengths: string[];
  gaps: string[];
  nextSteps: string[];
};

export type AdminLead = {
  id: string;
  source: LeadSource;
  apiKind: LeadApiKind;
  name: string;
  email?: string;
  phone?: string;
  title: string;
  preview: string;
  message?: string;
  /** Newsletter subscribers have no pipeline status. */
  status: LeadStatusValue | null;
  createdAt: string;
  updatedAt?: string;
  pageLabel?: string;
  pagePath?: string;
  details: Array<{ label: string; value: string }>;
  assessment?: LeadAssessment;
};

const PURPOSE_LABELS: Record<string, string> = {
  study: "Study / student visa",
  visit: "Visit / tourist visa",
  work: "Work / skilled employment",
  family: "Family / dependent visa",
  migration: "Long-term migration / PR",
  business: "Business travel",
};

const ANSWER_LABELS: Record<string, Record<string, string>> = {
  residence: { qatar: "Lives in Qatar", gcc: "Lives in GCC", other: "Outside GCC" },
  timeline: {
    urgent: "Urgent (under 1 month)",
    "1-3": "1–3 months",
    "3-6": "3–6 months",
    "6plus": "6+ months",
  },
  documentReady: { ready: "Documents ready", partial: "Partially ready", starting: "Just starting" },
  fundsReady: { strong: "Strong funds", moderate: "Moderate funds", early: "Still arranging" },
  travelHistory: { strong: "Strong travel history", some: "Some travel history", none: "No travel history" },
};

function titleCase(slug: string) {
  return slug
    .split("-")
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

export function describePage(path?: string | null) {
  if (!path) return undefined;
  if (path === "/") return "Homepage";
  if (path === "/contact") return "Contact page";
  if (path === "/welcome-popup") return "Welcome popup";
  if (path === "/footer") return "Site footer";
  if (path === "/blog") return "Blog";
  if (path === "/newsletter") return "Newsletter form";
  const [, section, slug] = path.split("/");
  if (section === "countries" && slug) return `Country · ${titleCase(slug)}`;
  if (section === "services" && slug) return `Service · ${titleCase(slug)}`;
  if (section === "visa-types" && slug) return `Visa type · ${titleCase(slug)}`;
  if (section === "embassies" && slug) return `Embassy · ${titleCase(slug)}`;
  return path;
}

function contactSource(
  sourcePage: string | null,
  message?: string | null
): LeadSource {
  if (sourcePage === "/welcome-popup") return "popup";
  if (
    sourcePage?.startsWith("/services/") ||
    /^Business interest:/i.test(message || "") ||
    /^Business Consultancy/i.test(message || "")
  ) {
    return "business";
  }
  if (!sourcePage || sourcePage === "/contact") return "contact";
  return "intake";
}

function parseJson<T>(raw: string | null | undefined): T | null {
  if (!raw) return null;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

function stringList(value: unknown) {
  return Array.isArray(value) ? value.filter((v): v is string => typeof v === "string") : [];
}

/** Welcome/intake leads store "Visa interest: X. Lead captured from Y." — pull out X. */
function extractInterest(message: string) {
  const business = message.match(/^Business interest:\s*(.+?)\./i);
  if (business?.[1]?.trim()) return business[1].trim();
  const match = message.match(/^Visa interest:\s*(.+?)\.\s*Lead captured from/i);
  const interest = match?.[1]?.trim();
  // Forms without an interest picker send placeholder values — not useful to show.
  if (!interest || /quick intake|general visa consultation/i.test(interest)) return undefined;
  return interest;
}

function splitContact(contact: string) {
  const value = contact.trim();
  return value.includes("@") ? { email: value } : { phone: value };
}

export function fromContactInquiry(item: ContactInquiry): AdminLead {
  const rawSource = contactSource(item.sourcePage, item.message);
  const interest = extractInterest(item.message);
  const isVisaTagged = /^\[VISA\]/i.test(item.subject || "");
  const source: LeadSource =
    rawSource === "contact" && isVisaTagged ? "intake" : rawSource;
  const pageLabel = describePage(item.sourcePage ?? "/contact");

  return {
    id: item.id,
    source,
    apiKind: "contact",
    name: item.name,
    email: item.email,
    phone: item.phone,
    title: interest
      ? source === "business"
        ? `Business: ${interest}`
        : `Visa: ${interest}`
      : source === "contact"
        ? item.subject
        : source === "business"
          ? "Business consultancy request"
          : isVisaTagged
            ? "Visa Consultancy enquiry"
            : "Free consultation request",
    preview:
      source === "contact" || source === "business" ? item.message : item.subject,
    message:
      source === "contact" || source === "business" || isVisaTagged
        ? item.message
        : undefined,
    status: item.status,
    createdAt: item.createdAt.toISOString(),
    updatedAt: item.updatedAt.toISOString(),
    pageLabel,
    pagePath: item.sourcePage ?? "/contact",
    details: [
      { label: "Subject", value: item.subject },
      ...(interest ? [{ label: "Interest", value: interest }] : []),
      ...(pageLabel ? [{ label: "Captured on", value: pageLabel }] : []),
    ],
  };
}

export function fromEligibility(item: EligibilitySubmission): AdminLead {
  const answers = parseJson<Record<string, string>>(item.notes) ?? {};
  const analysis = parseJson<Record<string, unknown>>(item.aiSummary);
  const purpose = PURPOSE_LABELS[item.purpose] ?? item.purpose;

  const details: AdminLead["details"] = [
    { label: "Destination", value: item.destinationCountry },
    { label: "Purpose", value: purpose },
  ];
  if (answers.nationality) details.push({ label: "Nationality", value: answers.nationality });
  for (const key of ["residence", "timeline", "documentReady", "fundsReady", "travelHistory"]) {
    const raw = answers[key];
    if (raw) {
      const label = {
        residence: "Residence",
        timeline: "Timeline",
        documentReady: "Documents",
        fundsReady: "Funds",
        travelHistory: "Travel history",
      }[key]!;
      details.push({ label, value: ANSWER_LABELS[key]?.[raw] ?? raw });
    }
  }

  const assessment: LeadAssessment | undefined =
    analysis && typeof analysis.score === "number"
      ? {
          score: analysis.score,
          tier: String(analysis.tier ?? ""),
          tierLabel: String(analysis.tierLabel ?? ""),
          headline: String(analysis.headline ?? ""),
          pathway: String(analysis.pathway ?? ""),
          strengths: stringList(analysis.strengths),
          gaps: stringList(analysis.gaps),
          nextSteps: stringList(analysis.nextSteps),
        }
      : undefined;

  const note = answers.notes?.trim();

  return {
    id: item.id,
    source: "eligibility",
    apiKind: "eligibility",
    name: item.name,
    ...splitContact(item.contact),
    title: `${purpose} → ${item.destinationCountry}`,
    preview: assessment
      ? `Readiness ${assessment.score}/100 · ${assessment.tierLabel}`
      : `Eligibility check for ${item.destinationCountry}`,
    message: note || undefined,
    status: item.status,
    createdAt: item.createdAt.toISOString(),
    updatedAt: item.updatedAt.toISOString(),
    pageLabel: "Eligibility checker",
    pagePath: "/eligibility",
    details,
    assessment,
  };
}

export function fromCallback(item: CallbackRequest): AdminLead {
  const preferred = [
    item.preferredDate
      ? item.preferredDate.toLocaleDateString("en-GB", {
          day: "numeric",
          month: "short",
          year: "numeric",
          timeZone: "Asia/Qatar",
        })
      : null,
    item.preferredTime,
  ]
    .filter(Boolean)
    .join(" · ");

  return {
    id: item.id,
    source: "callback",
    apiKind: "callback",
    name: item.name,
    phone: item.phone,
    title: "Requested a call back",
    preview: preferred ? `Preferred: ${preferred}` : "Any time",
    status: item.status,
    createdAt: item.createdAt.toISOString(),
    updatedAt: item.updatedAt.toISOString(),
    details: [{ label: "Preferred time", value: preferred || "Any time" }],
  };
}

export function fromNewsletter(item: NewsletterSubscriber): AdminLead {
  return {
    id: item.id,
    source: "newsletter",
    apiKind: "newsletter",
    name: item.email.split("@")[0] ?? item.email,
    email: item.email,
    title: "Subscribed to visa updates",
    preview: item.email,
    status: null,
    createdAt: item.subscribedAt.toISOString(),
    details: [{ label: "Email", value: item.email }],
  };
}
