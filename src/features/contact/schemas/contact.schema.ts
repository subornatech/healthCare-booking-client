import * as z from "zod";

/**
 * Contact / support-ticket form.
 *
 * Mirrors the server-side Zod schema in
 * `api/src/modules/ticket/ticket.schema.ts`.
 */
export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Name must be at least 2 characters.")
    .max(80, "Name is too long."),
  email: z
    .string()
    .trim()
    .min(1, "Email is required.")
    .email("Enter a valid email address."),
  subject: z
    .string()
    .trim()
    .min(3, "Subject must be at least 3 characters.")
    .max(150, "Subject is too long."),
  message: z
    .string()
    .trim()
    .min(10, "Message must be at least 10 characters.")
    .max(4000, "Message is too long."),
});

export type ContactValues = z.infer<typeof contactSchema>;
