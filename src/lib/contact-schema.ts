import { z } from "zod";

export const CONTACT_SUBJECTS = ["Product question", "Feedback", "Business enquiry", "Other"] as const;

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(100, "Name is too long."),
  email: z.email("Please enter a valid email address.").max(254, "Email is too long."),
  subject: z.enum(CONTACT_SUBJECTS, { error: "Please choose a subject." }),
  message: z.string().trim().min(10, "Please write at least 10 characters.").max(4000, "Message is too long (4000 characters maximum)."),
  website: z.string().max(0).optional(), // honeypot
  turnstileToken: z.string().optional(),
});
export type ContactInput = z.infer<typeof contactSchema>;
