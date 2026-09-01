export const WELCOME_POPUP_STORAGE_KEY = "vv-welcome-popup-v1";

export const welcomePopupContent = {
  eyebrow: "Welcome to Venture Visionary",
  title: "Your visa journey starts here",
  description:
    "Qatar's trusted visa consultancy — study, work, visit, family, and business pathways with clear guidance from first enquiry to submission.",
  perks: [
    "Free eligibility guidance",
    "WhatsApp & callback support",
    "Transparent, honest advice",
  ],
  cta: "Get My Free Consultation",
  dismiss: "Maybe later",
  successTitle: "You're all set!",
  successMessage:
    "Thank you — our visa experts will reach out shortly via phone or WhatsApp.",
  privacyNote:
    "By submitting, you agree to our Privacy Policy. We never share your details with third parties.",
};

export const welcomeVisaInterests = [
  { value: "general", label: "General visa consultation" },
  { value: "study", label: "Student visa" },
  { value: "work", label: "Work visa" },
  { value: "visit", label: "Tourist / visit visa" },
  { value: "business", label: "Business visa" },
  { value: "family", label: "Family / spouse visa" },
  { value: "migration", label: "Migration / PR" },
] as const;
