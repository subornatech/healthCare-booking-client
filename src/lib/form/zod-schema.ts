import type { FieldValues } from "react-hook-form";
import * as z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

/**
 * Zod → React Hook Form bridge helpers.
 *
 * Every form in the app validates with Zod and reports errors through the
 * shared `<FormField>` component, so validation UX is consistent everywhere.
 *
 * Schemas are constrained to `FieldValues` so React Hook Form can key errors
 * by field name.
 */
export type ZodFormSchema = z.ZodType<FieldValues, FieldValues>;

export type ZodFormValues<TSchema extends ZodFormSchema> = z.output<TSchema>;

/**
 * Standard `zodResolver` with focus management after a failed submit.
 * `shouldFocusError` defaults to true so keyboard and screen-reader users
 * land on the first invalid control.
 */
export function createFormResolver<TSchema extends ZodFormSchema>(schema: TSchema) {
  return zodResolver(schema);
}

/** Build an error record keyed by field name, for mapping API errors too. */
export function zodErrorToFieldErrors(
  error: z.ZodError,
): Record<string, string> {
  const errors: Record<string, string> = {};

  for (const issue of error.issues) {
    const key = issue.path.join(".") || "_root";
    if (!(key in errors)) errors[key] = issue.message;
  }

  return errors;
}

/** Return the first message for a field path, if any. */
export function getFieldError(
  errors: Record<string, string>,
  field: string,
): string | undefined {
  return errors[field];
}
