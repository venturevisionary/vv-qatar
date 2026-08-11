export type EligibilityAnswers = {
  name: string;
  contact: string;
  destinationCountry: string;
  purpose: string;
  nationality: string;
  residence: string;
  timeline: string;
  documentReady: string;
  fundsReady: string;
  travelHistory: string;
  notes?: string;
};

export type EligibilityAnalysis = {
  score: number;
  tier: "strong" | "promising" | "needs_prep" | "complex";
  tierLabel: string;
  headline: string;
  summary: string;
  pathway: string;
  strengths: string[];
  gaps: string[];
  documents: string[];
  nextSteps: string[];
  disclaimer: string;
};

const PURPOSE_LABELS: Record<string, string> = {
  study: "Study / student visa",
  visit: "Visit / tourist visa",
  work: "Work / skilled employment",
  family: "Family / dependent visa",
  migration: "Long-term migration / PR",
  business: "Business / short professional travel",
};

function clamp(n: number, min = 0, max = 100) {
  return Math.max(min, Math.min(max, Math.round(n)));
}

function purposePathway(purpose: string, destination: string) {
  const dest = destination || "your destination";
  switch (purpose) {
    case "study":
      return `A structured study pathway for ${dest}, starting with course shortlisting, offer/acceptance readiness, and financial + academic document packing.`;
    case "work":
      return `An employment-led pathway for ${dest}, focused on role fit, sponsorship/permit requirements, and employment evidence quality.`;
    case "family":
      return `A family/dependent pathway for ${dest}, centred on relationship evidence, sponsor status, and supporting civil documents.`;
    case "migration":
      return `A longer-horizon migration plan for ${dest}, with eligibility screening, profile scoring, and staged document strategy.`;
    case "business":
      return `A business/professional travel pathway for ${dest}, emphasising itinerary clarity, invitation/commercial purpose, and ties to Qatar.`;
    default:
      return `A visit pathway for ${dest}, with itinerary, accommodation, funds, and return-intent documentation as the core.`;
  }
}

function baseDocuments(purpose: string) {
  const common = [
    "Valid passport (recommended 6+ months validity)",
    "Qatar ID / residency proof",
    "Recent passport photographs",
    "Completed application form for the chosen pathway",
  ];

  const byPurpose: Record<string, string[]> = {
    study: [
      "Offer letter / admission confirmation",
      "Academic transcripts and certificates",
      "Proof of funds / sponsor support letters",
      "Language test result (if required)",
    ],
    work: [
      "Job offer / contract draft",
      "CV and employment history evidence",
      "Professional certificates / licences",
      "Sponsor or company invitation details",
    ],
    family: [
      "Marriage / birth / relationship certificates",
      "Sponsor passport and status documents",
      "Proof of genuine relationship / cohabitation where relevant",
      "Financial sponsorship evidence",
    ],
    migration: [
      "Education and skilled-work evidence pack",
      "Language / skills assessment (if applicable)",
      "Police clearance planning checklist",
      "Funds and settlement plan overview",
    ],
    business: [
      "Business invitation / conference registration",
      "Company letter explaining purpose of travel",
      "Itinerary and hotel bookings",
      "Trade licence / employment letter in Qatar",
    ],
    visit: [
      "Travel itinerary and return ticket plan",
      "Hotel booking or host invitation",
      "Bank statements / proof of funds",
      "Employment or study letter showing ties to Qatar",
    ],
  };

  return [...common, ...(byPurpose[purpose] || byPurpose.visit)];
}

/**
 * Professional rule-based eligibility analysis.
 * Feels like an AI briefing: score, pathway, strengths, gaps, docs, next steps.
 * Does not guarantee visa outcomes — embassy decisions remain final.
 */
export function analyzeEligibility(input: EligibilityAnswers): EligibilityAnalysis {
  let score = 48;
  const strengths: string[] = [];
  const gaps: string[] = [];

  const purpose = input.purpose || "visit";
  const destination = input.destinationCountry.trim();
  const purposeLabel = PURPOSE_LABELS[purpose] || purpose;

  if (destination) {
    score += 6;
    strengths.push(`Clear destination focus: ${destination}.`);
  } else {
    gaps.push("Choose a destination so guidance can be pathway-specific.");
  }

  if (PURPOSE_LABELS[purpose]) {
    score += 8;
    strengths.push(`Purpose selected: ${purposeLabel}.`);
  }

  if (input.nationality.trim().length >= 2) {
    score += 5;
    strengths.push(`Passport / nationality noted (${input.nationality.trim()}).`);
  } else {
    gaps.push("Add nationality so entry rules and document expectations can be refined.");
  }

  if (input.residence === "qatar") {
    score += 7;
    strengths.push("Qatar-based applicants can prepare with local document support and appointment guidance.");
  } else if (input.residence === "gcc") {
    score += 5;
    strengths.push("GCC residence often helps with document access and regional travel planning.");
  } else {
    score += 2;
    gaps.push("Confirm current residence documents early — they affect invitation, funds, and appointment logistics.");
  }

  switch (input.timeline) {
    case "urgent":
      score -= 4;
      gaps.push("Urgent timelines raise pressure on appointments, translations, and missing documents.");
      break;
    case "1-3":
      score += 6;
      strengths.push("A 1–3 month window is realistic for organised document preparation.");
      break;
    case "3-6":
      score += 8;
      strengths.push("A 3–6 month runway allows stronger preparation and fewer last-minute gaps.");
      break;
    case "6plus":
      score += 7;
      strengths.push("Longer planning horizon supports staged eligibility and stronger evidence quality.");
      break;
    default:
      gaps.push("Set a timeline so next steps can be prioritised.");
  }

  if (input.documentReady === "ready") {
    score += 12;
    strengths.push("You already have core documents organised — that improves application readiness.");
  } else if (input.documentReady === "partial") {
    score += 4;
    gaps.push("Complete missing documents before filing to avoid avoidable delays.");
  } else {
    score -= 6;
    gaps.push("Start a document checklist now — incomplete files are the most common slowdown.");
  }

  if (input.fundsReady === "strong") {
    score += 10;
    strengths.push("Financial readiness looks comparatively strong for the selected pathway.");
  } else if (input.fundsReady === "moderate") {
    score += 3;
    gaps.push("Strengthen bank evidence / sponsor letters to match embassy expectations.");
  } else {
    score -= 8;
    gaps.push("Funds evidence appears early-stage — build a clearer financial pack before applying.");
  }

  if (input.travelHistory === "strong") {
    score += 8;
    strengths.push("Prior travel history can support credibility for visit and short-stay pathways.");
  } else if (input.travelHistory === "some") {
    score += 3;
    strengths.push("Some travel history is helpful; pair it with strong ties-to-Qatar evidence.");
  } else {
    score -= 2;
    gaps.push("Limited travel history means ties, funds, and itinerary clarity matter even more.");
  }

  if (input.contact.trim().length >= 8) {
    score += 2;
  }

  score = clamp(score);

  let tier: EligibilityAnalysis["tier"];
  let tierLabel: string;
  let headline: string;

  if (score >= 78) {
    tier = "strong";
    tierLabel = "Strong readiness";
    headline = "Your profile looks well positioned for a guided application plan.";
  } else if (score >= 62) {
    tier = "promising";
    tierLabel = "Promising profile";
    headline = "You have a workable base — a few focused upgrades can raise readiness.";
  } else if (score >= 45) {
    tier = "needs_prep";
    tierLabel = "Needs preparation";
    headline = "Eligibility is possible, but document and planning gaps should be closed first.";
  } else {
    tier = "complex";
    tierLabel = "Complex / early stage";
    headline = "This case needs careful scoping before any filing timeline is set.";
  }

  const summary = `Based on your answers for ${purposeLabel.toLowerCase()} toward ${destination || "your destination"}, your readiness score is ${score}/100 (${tierLabel.toLowerCase()}). This is a preparation briefing — not an approval prediction. Final decisions always remain with the relevant embassy or immigration authority.`;

  const nextSteps = [
    "Book a free consultation to validate pathway fit and missing evidence.",
    "Build a destination-specific document checklist with Venture Visionary.",
    "Organise funds, employment/study ties, and identity documents in one pack.",
    "Only then move to forms, appointments, and submission readiness.",
  ];

  if (tier === "strong" || tier === "promising") {
    nextSteps.unshift("Prioritise a short consultation to lock the exact visa category and timeline.");
  } else {
    nextSteps.unshift("Start with a preparation consult — avoid rushing into applications.");
  }

  return {
    score,
    tier,
    tierLabel,
    headline,
    summary,
    pathway: purposePathway(purpose, destination),
    strengths: strengths.slice(0, 5),
    gaps: gaps.slice(0, 5),
    documents: baseDocuments(purpose),
    nextSteps: nextSteps.slice(0, 4),
    disclaimer:
      "Venture Visionary provides guidance and document-preparation support. Visa approval is never guaranteed and remains solely with the embassy, consulate, or immigration authority.",
  };
}

export function formatAnalysisForStorage(analysis: EligibilityAnalysis) {
  return JSON.stringify(analysis);
}

export function formatNotesForStorage(input: EligibilityAnswers) {
  return JSON.stringify({
    nationality: input.nationality,
    residence: input.residence,
    timeline: input.timeline,
    documentReady: input.documentReady,
    fundsReady: input.fundsReady,
    travelHistory: input.travelHistory,
    notes: input.notes || "",
  });
}
