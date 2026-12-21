import * as z from "zod";
import { LIMITS } from "@/lib/constants";

/**
 * Reusable Zod validators.
 *
 * Feature schemas compose these so error copy and rules stay consistent
 * across forms instead of being re-declared per page.
 */
export const requiredString = (message = "This field is required.") =>
  z.string().trim().min(1, message);

export const optionalString = () => z.string().trim().max(2_000).optional();

export const emailSchema = z
  .string()
  .trim()
  .min(1, "Email is required.")
  .email("Enter a valid email address.");

export const passwordSchema = z
  .string()
  .min(LIMITS.passwordMin, `Password must be at least ${LIMITS.passwordMin} characters.`)
  .max(LIMITS.passwordMax, "Password is too long.")
  .regex(/[A-Za-z]/, "Password must contain a letter.")
  .regex(/[0-9]/, "Password must contain a number.");

export const nameSchema = z
  .string()
  .trim()
  .min(2, "Name must be at least 2 characters.")
  .max(LIMITS.nameMax, `Name must be at most ${LIMITS.nameMax} characters.`);

export const phoneSchema = z
  .string()
  .trim()
  .regex(/^\+?[0-9\s-]{7,20}$/, "Enter a valid phone number.")
  .optional()
  .or(z.literal(""));

export const slugSchema = z
  .string()
  .trim()
  .regex(
    /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
    "Use lowercase letters, numbers, and single hyphens.",
  );

export const uuidSchema = z.string().uuid("Invalid identifier.");

/** ISO-8601 date string validator. */
export const isoDateSchema = z
  .string()
  .trim()
  .min(1, "Date is required.")
  .refine((value) => !Number.isNaN(Date.parse(value)), "Enter a valid date.");

export function createEnumSchema<T extends readonly [string, ...string[]]>(
  values: T,
  message = "Select a valid option.",
) {
  return z.enum(values, { message });
}
