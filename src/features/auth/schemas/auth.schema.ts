import * as z from "zod";

export const passwordSchema = z
  .string()
  .trim()
  .min(8, "Password must be at least 8 characters.")
  .regex(/[A-Za-z]/, "Password must contain a letter.")
  .regex(/[0-9]/, "Password must contain a number.");

export const loginSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, "Email is required.")
    .email("Enter a valid email address."),
  password: z.string().trim().min(1, "Password is required."),
});

export const registerSchema = z
  .object({
    /**
     * Self-serve roles only. ADMIN accounts are provisioned by the backend,
     * never through public registration.
     */
    role: z.enum(["USER", "OPERATOR"]).default("USER"),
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
    password: passwordSchema,
    confirmPassword: z.string().trim().min(1, "Confirm your password."),
  })
  .superRefine(({ confirmPassword, password }, ctx) => {
    if (confirmPassword !== password) {
      ctx.addIssue({
        code: "custom",
        path: ["confirmPassword"],
        message: "Passwords do not match.",
      });
    }
  });

export type LoginValues = z.infer<typeof loginSchema>;
export type RegisterValues = z.infer<typeof registerSchema>;
