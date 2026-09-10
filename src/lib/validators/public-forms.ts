import { z } from "zod";

export const contactInquirySchema = z.object({
  name: z.string().min(2).max(80),
  email: z.email(),
  phone: z.string().min(7).max(30),
  subject: z.string().min(2).max(120),
  message: z.string().min(10).max(2000),
  sourcePage: z.string().default("/contact"),
});

export const welcomeLeadSchema = z.object({
  name: z.string().min(2).max(80),
  email: z.email(),
  phone: z.string().min(7).max(30),
  interest: z.string().min(2).max(120).default("General visa consultation"),
  sourcePage: z.string().min(1).max(200).default("/welcome-popup"),
  subject: z.string().min(2).max(160).optional(),
});

export type WelcomeLeadInput = z.infer<typeof welcomeLeadSchema>;

export const newsletterSubscribeSchema = z.object({
  email: z.email(),
  sourcePage: z.string().min(1).max(200).default("/newsletter"),
});

export type NewsletterSubscribeInput = z.infer<typeof newsletterSubscribeSchema>;

export const eligibilitySubmissionSchema = z.object({
  name: z.string().min(2).max(80),
  contact: z.string().min(5).max(120),
  destinationCountry: z.string().min(2).max(80),
  purpose: z.enum(["study", "visit", "work", "family", "migration", "business"]),
  nationality: z.string().min(2).max(80),
  residence: z.enum(["qatar", "gcc", "other"]),
  timeline: z.enum(["urgent", "1-3", "3-6", "6plus"]),
  documentReady: z.enum(["ready", "partial", "starting"]),
  fundsReady: z.enum(["strong", "moderate", "early"]),
  travelHistory: z.enum(["strong", "some", "none"]),
  notes: z.string().max(1500).optional(),
});

export type ContactInquiryInput = z.infer<typeof contactInquirySchema>;
export type EligibilitySubmissionInput = z.infer<
  typeof eligibilitySubmissionSchema
>;
