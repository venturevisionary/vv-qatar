export type VisaCategory = {
  slug: string;
  title: string;
  summary: string;
  description: string;
  icon: string;
  image: string;
  highlights: string[];
  documents: string[];
  process: string[];
};

export const visaCategories: VisaCategory[] = [
  {
    slug: "student-visa",
    title: "Student Visa",
    summary: "University admissions, offer support, and education consultancy.",
    description:
      "Plan your international education journey with profile assessment, institution guidance, document preparation, and visa application support from Qatar.",
    icon: "GraduationCap",
    image:
      "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=1400&q=85",
    highlights: [
      "Course and destination guidance",
      "Admission and offer-letter support",
      "Financial document readiness",
      "Pre-departure consultation",
    ],
    documents: [
      "Valid passport and Qatar ID",
      "Academic certificates and transcripts",
      "Language proficiency results",
      "University offer or acceptance letter",
      "Bank statements and sponsorship evidence",
      "Statement of purpose and supporting forms",
    ],
    process: [
      "Profile and study-goal assessment",
      "Institution and course shortlisting",
      "Admission document preparation",
      "Visa file review and submission guidance",
      "Interview and pre-departure preparation",
    ],
  },
  {
    slug: "work-visa",
    title: "Work Visa",
    summary: "Employment documentation and employer-aligned visa support.",
    description:
      "Navigate employer-sponsored and skilled work pathways with structured document checks, application planning, and destination-specific guidance.",
    icon: "BriefcaseBusiness",
    image:
      "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1400&q=85",
    highlights: [
      "Employment pathway assessment",
      "Employer document coordination",
      "Qualification and experience checks",
      "Application timeline planning",
    ],
    documents: [
      "Valid passport and Qatar ID",
      "Employment offer or contract",
      "Educational and professional certificates",
      "Updated CV and experience letters",
      "Police clearance where required",
      "Medical and employer supporting documents",
    ],
    process: [
      "Employment eligibility review",
      "Employer and applicant checklist",
      "Credential and document verification",
      "Application preparation and submission",
      "Post-approval travel guidance",
    ],
  },
  {
    slug: "tourist-visa",
    title: "Tourist Visa",
    summary: "Travel-focused support with itinerary and document guidance.",
    description:
      "Prepare a clear short-stay application with travel plans, reservations, financial evidence, and destination-specific supporting documents.",
    icon: "Plane",
    image:
      "https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=1400&q=85",
    highlights: [
      "Destination requirement check",
      "Itinerary and reservation guidance",
      "Financial evidence review",
      "Travel-purpose documentation",
    ],
    documents: [
      "Valid passport and Qatar ID",
      "Recent passport photographs",
      "Bank statements and salary evidence",
      "Flight and hotel reservations",
      "Travel insurance where required",
      "Employment NOC or sponsor documents",
    ],
    process: [
      "Travel profile consultation",
      "Personalized document checklist",
      "Application and itinerary preparation",
      "Appointment and biometric guidance",
      "Application tracking support",
    ],
  },
  {
    slug: "visit-visa",
    title: "Visit Visa",
    summary: "Family and short-stay visitor processes with complete preparation.",
    description:
      "Visit family or friends abroad with invitation, relationship, accommodation, and financial documents organized into a clear application.",
    icon: "Users",
    image:
      "https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=1400&q=85",
    highlights: [
      "Invitation letter guidance",
      "Relationship evidence review",
      "Sponsor document preparation",
      "Short-stay application support",
    ],
    documents: [
      "Valid passport and Qatar ID",
      "Invitation and host identification",
      "Relationship supporting documents",
      "Accommodation information",
      "Bank statements or sponsor evidence",
      "Employment and return-tie documents",
    ],
    process: [
      "Purpose and host assessment",
      "Applicant and sponsor checklist",
      "Invitation document review",
      "Application preparation",
      "Submission and follow-up guidance",
    ],
  },
  {
    slug: "business-visa",
    title: "Business Visa",
    summary: "Business travel, meetings, events, and conference visa support.",
    description:
      "Present your commercial travel purpose clearly with company, invitation, event, and financial documents prepared for a short business visit.",
    icon: "BadgeCheck",
    image:
      "https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=1400&q=85",
    highlights: [
      "Business-purpose assessment",
      "Invitation and company documents",
      "Conference and event support",
      "Executive travel preparation",
    ],
    documents: [
      "Valid passport and Qatar ID",
      "Business invitation letter",
      "Employer NOC and company letter",
      "Trade license or company registration",
      "Meeting or event confirmation",
      "Bank statements and travel bookings",
    ],
    process: [
      "Business travel consultation",
      "Host and company document review",
      "Application file preparation",
      "Appointment and submission support",
      "Travel-readiness confirmation",
    ],
  },
  {
    slug: "family-visa",
    title: "Family Visa",
    summary: "Dependent and reunion pathways with structured filing guidance.",
    description:
      "Bring eligible family members together through a carefully organized dependent or reunion application supported by relationship and sponsor evidence.",
    icon: "HeartHandshake",
    image:
      "https://images.unsplash.com/photo-1609220136736-443140cffec6?auto=format&fit=crop&w=1400&q=85",
    highlights: [
      "Dependent eligibility review",
      "Relationship evidence planning",
      "Sponsor income assessment",
      "Family application coordination",
    ],
    documents: [
      "Passports and residence identification",
      "Marriage and birth certificates",
      "Sponsor employment and salary evidence",
      "Bank statements and accommodation proof",
      "Attested civil documents",
      "Medical or police records where required",
    ],
    process: [
      "Family eligibility consultation",
      "Sponsor and dependent assessment",
      "Civil document verification",
      "Application preparation and filing",
      "Decision and arrival guidance",
    ],
  },
  {
    slug: "permanent-residency",
    title: "Permanent Residency",
    summary: "Long-term migration planning, eligibility checks, and case strategy.",
    description:
      "Build a long-term migration strategy around your age, education, work history, language ability, finances, and preferred destination.",
    icon: "ShieldCheck",
    image:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1400&q=85",
    highlights: [
      "Profile and points assessment",
      "Destination pathway comparison",
      "Credential and language planning",
      "Long-term case strategy",
    ],
    documents: [
      "Valid passports and identity documents",
      "Academic and professional credentials",
      "Language test results",
      "Detailed employment references",
      "Police clearances and medical records",
      "Settlement funds and civil documents",
    ],
    process: [
      "Comprehensive profile assessment",
      "Pathway and destination strategy",
      "Credential and document preparation",
      "Expression of interest or application",
      "Post-invitation and settlement guidance",
    ],
  },
];

export function getVisaCategory(slug: string) {
  return visaCategories.find((category) => category.slug === slug);
}
