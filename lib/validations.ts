import { z } from "zod";

export const sectorOptions = [
  "Business / SME",
  "School or training centre",
  "Clinic, hospital or pharmacy",
  "Law firm or chambers",
  "Government MDA or agency",
  "Association or cooperative",
  "Something else",
] as const;

export const budgetOptions = ["₦80k–₦180k", "₦180k–₦250k", "₦250k+", "Not sure yet"] as const;
export const contactOptions = ["WhatsApp", "Call", "Email"] as const;

export const quoteSchema = z.object({
  name: z.string().trim().min(2, "Please tell us your name.").max(80),
  organisation: z.string().trim().min(2, "Which organisation is this for?").max(120),
  sector: z.enum(sectorOptions, { message: "Please choose your sector." }),
  pain: z
    .string()
    .trim()
    .min(15, "A sentence or two helps us prepare. What's hurting most?")
    .max(2000, "Please keep it under 2,000 characters."),
  budget: z.enum(budgetOptions, { message: "Please choose a budget range." }),
  preferred: z.enum(contactOptions, { message: "How should we reach you?" }),
  reach: z
    .string()
    .trim()
    .min(5, "Your phone number or email, so we can reply.")
    .max(120)
    .refine(
      (v) => /^[+\d][\d\s()-]{6,}$/.test(v) || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v),
      "Enter a valid phone number or email address.",
    ),
  context: z.string().max(120).optional(),
  // Honeypot: real people never see or fill this.
  website: z.string().max(0).optional(),
});

export type QuoteInput = z.infer<typeof quoteSchema>;
