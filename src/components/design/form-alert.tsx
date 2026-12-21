"use client";

import { CircleAlert } from "lucide-react";
import { cn } from "cn";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { getErrorMessage } from "@/lib/api/error";

type FormAlertProps = {
  /** Error thrown by a mutation/service call, or a plain message. */
  error?: unknown;
  title?: string;
  /** Map of field errors returned by the API, rendered as a list. */
  fieldErrors?: Record<string, string>;
  className?: string;
};

/**
 * Form-level error surface.
 *
 * Renders a top-level API/validation failure plus any per-field messages the
 * server returned, so users never lose the reason a submit failed.
 */
export function FormAlert({
  error,
  title = "We could not complete that request",
  fieldErrors,
  className,
}: FormAlertProps) {
  const hasFieldErrors = Boolean(fieldErrors && Object.keys(fieldErrors).length > 0);

  if (!error && !hasFieldErrors) return null;

  const message = error ? getErrorMessage(error) : "Please correct the highlighted fields.";

  return (
    <Alert variant="destructive" className={cn(className)} role="alert">
      <CircleAlert aria-hidden="true" />
      <AlertTitle>{title}</AlertTitle>
      <AlertDescription className="space-y-2">
        <p>{message}</p>
        {hasFieldErrors && (
          <ul className="list-inside list-disc space-y-1 text-sm">
            {Object.entries(fieldErrors ?? {}).map(([field, fieldMessage]) => (
              <li key={field}>{fieldMessage}</li>
            ))}
          </ul>
        )}
      </AlertDescription>
    </Alert>
  );
}
