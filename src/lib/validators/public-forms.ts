import { z } from "zod";

export const contactInquirySchema = z.object({
  name: z.string().min(2).max(80),
  email: z.email(),
  phone: z.string().min(7).max(30),
  subject: z.string().min(2).max(120),
  message: z.string().min(10).max(2000),
  sourcePage: z.string().default("/contact"),
});

export const eligibilitySubmissionSchema = z.object({
  name: z.string().min(2).max(80),
  contact: z.string().min(5).max(120),
  destinationCountry: z.string().min(2).max(80),
  purpose: z.string().min(2).max(80),
  notes: z.string().max(1500).optional(),
});

export type ContactInquiryInput = z.infer<typeof contactInquirySchema>;
export type EligibilitySubmissionInput = z.infer<
  typeof eligibilitySubmissionSchema
>;
