import * as z from "zod";

/**
 * Assignment policy: minimum 6 characters with at least one uppercase and one
 * lowercase letter. The server enforces the same rule in Better Auth's password
 * hasher, so this is only client-side feedback — never the security boundary.
 */
export const passwordSchema = z
  .string()
  .trim()
  .min(6, "Password must be at least 6 characters.")
  .regex(/[A-Z]/, "Password must contain an uppercase letter.")
  .regex(/[a-z]/, "Password must contain a lowercase letter.");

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
