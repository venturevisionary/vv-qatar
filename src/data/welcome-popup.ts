export const WELCOME_POPUP_STORAGE_KEY = "vv-welcome-popup-v3";

export const welcomePopupContent = {
  eyebrow: "Free guidance",
  title: "Start your visa journey",
  description: "Leave your details — our Doha experts reply on WhatsApp.",
  cta: "Get free consultation",
  dismiss: "Maybe later",
  successTitle: "You're on the list!",
  successMessage: "Thanks — our team will contact you shortly via phone or WhatsApp.",
  trust: ["Free reply", "Doha experts", "WhatsApp"],
};

export const welcomeVisaInterests = [
  { value: "general", label: "General" },
  { value: "study", label: "Student" },
  { value: "work", label: "Work" },
  { value: "visit", label: "Visit" },
  { value: "business", label: "Business" },
  { value: "family", label: "Family" },
  { value: "migration", label: "PR / Migrate" },
] as const;
