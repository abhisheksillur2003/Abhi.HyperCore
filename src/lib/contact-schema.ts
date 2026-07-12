import { z } from "zod";

/** Shared contact form schema — used by the form and the API route. */
export const contactSchema = z.object({
  name: z.string().min(2, "Please enter your name.").max(80),
  email: z.string().email("Please enter a valid email."),
  subject: z.string().min(2, "Add a short subject.").max(120),
  message: z.string().min(10, "Tell me a little more (10+ characters).").max(2000),
  // Honeypot — must stay empty. Bots fill it in.
  company: z.string().max(0).optional(),
});

export type ContactInput = z.infer<typeof contactSchema>;
