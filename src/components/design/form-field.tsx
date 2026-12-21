"use client";

import { cn } from "cn";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/ui/field";

type RenderProps = {
  id: string;
  name: string;
  "aria-describedby"?: string;
  "aria-invalid"?: boolean;
  "aria-required"?: boolean;
};

type FormFieldProps = {
  label: string;
  name: string;
  /** Validation or API error message for this field. */
  error?: string;
  description?: string;
  required?: boolean;
  className?: string;
  children: (props: RenderProps) => React.ReactNode;
};

/**
 * Accessible form field wrapper for React Hook Form.
 *
 * Connects label, description and error to the control through
 * `aria-describedby` / `aria-invalid`, so screen readers announce problems
 * without relying on color alone.
 */
export function FormField({
  label,
  name,
  error,
  description,
  required,
  className,
  children,
}: FormFieldProps) {
  const descriptionId = description ? `${name}-description` : undefined;
  const errorId = error ? `${name}-error` : undefined;
  const describedBy = [descriptionId, errorId].filter(Boolean).join(" ");

  return (
    <Field
      data-invalid={Boolean(error)}
      className={cn("gap-1.5", className)}
    >
      <FieldLabel htmlFor={name} className="text-sm font-medium">
        {label}
        {required && (
          <span aria-hidden="true" className="text-destructive">
            *
          </span>
        )}
      </FieldLabel>
      {children({
        id: name,
        name,
        "aria-describedby": describedBy || undefined,
        "aria-invalid": Boolean(error) || undefined,
        "aria-required": required || undefined,
      })}
      {description && (
        <FieldDescription id={descriptionId}>{description}</FieldDescription>
      )}
      <FieldError id={errorId}>{error}</FieldError>
    </Field>
  );
}
