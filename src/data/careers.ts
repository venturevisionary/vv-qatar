export type JobVacancy = {
  id: string;
  title: string;
  department: string;
  location: string;
  type: "Full-time" | "Part-time" | "Contract";
  experience: string;
  summary: string;
  responsibilities: string[];
  requirements: string[];
  postedLabel: string;
};

export const careerCulture = [
  {
    title: "Client-first craft",
    text: "Every role supports honest guidance, no shortcuts, no false promises.",
  },
  {
    title: "Grow with the brand",
    text: "Learn destination pathways, documentation standards, and premium service delivery.",
  },
  {
    title: "Qatar-based team",
    text: "Work from our Doha office with clear processes, mentorship, and real impact.",
  },
];

export const jobVacancies: JobVacancy[] = [
  {
    id: "visa-consultant",
    title: "Visa Consultant",
    department: "Advisory",
    location: "Doha, Qatar",
    type: "Full-time",
    experience: "2+ years",
    summary:
      "Guide clients through study, work, visit, and family visa pathways with clear timelines and document checklists.",
    responsibilities: [
      "Conduct eligibility assessments and recommend suitable visa routes",
      "Prepare document checklists and review client submissions",
      "Coordinate embassy/consulate appointment readiness",
      "Maintain accurate case notes and follow-ups on WhatsApp and CRM",
    ],
    requirements: [
      "Strong English communication; Arabic or Bengali is a plus",
      "Experience in visa consultancy, travel, or immigration support",
      "Detail-oriented with calm client handling under deadlines",
      "Comfortable with digital tools and structured workflows",
    ],
    postedLabel: "Open now",
  },
  {
    id: "client-relations-executive",
    title: "Client Relations Executive",
    department: "Operations",
    location: "Doha, Qatar",
    type: "Full-time",
    experience: "1–3 years",
    summary:
      "Be the first premium touchpoint for enquiries, qualify leads, book consultations, and keep clients informed.",
    responsibilities: [
      "Respond to calls, WhatsApp, and web leads within service SLAs",
      "Schedule consultations and prepare briefing notes for advisors",
      "Track pipeline status and send polite follow-ups",
      "Uphold brand tone: clear, respectful, and transparent",
    ],
    requirements: [
      "Excellent phone and written communication",
      "CRM or lead-handling experience preferred",
      "Organized multitasker with a polished presence",
      "Willingness to work Qatar business hours including Friday evenings as rostered",
    ],
    postedLabel: "Hiring",
  },
  {
    id: "document-specialist",
    title: "Document & File Specialist",
    department: "Compliance",
    location: "Doha, Qatar",
    type: "Full-time",
    experience: "1+ years",
    summary:
      "Own file completeness, verify documents, flag gaps early, and keep submissions embassy-ready.",
    responsibilities: [
      "Audit passport, financial, and supporting documents against checklists",
      "Organize digital case files with clear naming and version control",
      "Escalate missing or inconsistent items to consultants quickly",
      "Support pre-submission quality checks before lodge dates",
    ],
    requirements: [
      "High attention to detail and document literacy",
      "Experience with scanning, PDF tools, and cloud folders",
      "Discretion with confidential client information",
      "Reliable, process-driven work style",
    ],
    postedLabel: "Open now",
  },
  {
    id: "digital-marketing-associate",
    title: "Digital Marketing Associate",
    department: "Growth",
    location: "Doha, Qatar (hybrid possible)",
    type: "Full-time",
    experience: "1–2 years",
    summary:
      "Help grow Venture Visionary’s presence with polished content, social campaigns, and lead funnels.",
    responsibilities: [
      "Create and schedule social posts aligned with brand voice",
      "Support landing pages, eligibility campaigns, and WhatsApp CTAs",
      "Track basic performance metrics and report weekly insights",
      "Coordinate photography/video for office and client stories (with consent)",
    ],
    requirements: [
      "Hands-on with Meta/Instagram and Canva or similar tools",
      "Strong written English; bilingual content skills are a plus",
      "Understanding of lead generation for service businesses",
      "Portfolio of social or content work preferred",
    ],
    postedLabel: "New",
  },
];
