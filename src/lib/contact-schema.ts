import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(100),
  email: z.email("Please enter a valid email address.").max(200),
  subject: z.string().trim().min(3, "Please enter a subject.").max(150),
  message: z.string().trim().min(10, "Please write at least 10 characters.").max(5000),
  website: z.string().max(0).optional(), // honeypot
  turnstileToken: z.string().optional(),
});
export type ContactInput = z.infer<typeof contactSchema>;
