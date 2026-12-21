"use client";

import Link from "next/link";
import { useState } from "react";
import { CheckCircle2, Loader2, MailCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { FormField } from "@/components/design/form-field";
import { FormAlert } from "@/components/design/form-alert";
import { authService } from "@/features/auth/api/auth.service";
import { useZodForm } from "@/lib/form/use-zod-form";
import { emailSchema } from "@/lib/validation/validators";
import { useToast } from "@/hooks/use-toast";
import * as z from "zod";

const forgotPasswordSchema = z.object({ email: emailSchema });
type ForgotPasswordValues = z.infer<typeof forgotPasswordSchema>;

/**
 * Password reset request.
 *
 * Always reports the same neutral message regardless of whether the address
 * exists, so the form cannot be used to enumerate accounts.
 */
export function ForgotPasswordForm() {
  const toast = useToast();
  const [serverError, setServerError] = useState<unknown>(null);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const form = useZodForm(forgotPasswordSchema, {
    defaultValues: { email: "" },
  });

  async function onSubmit(values: ForgotPasswordValues) {
    setServerError(null);
    setSubmitting(true);

    try {
      await authService.requestPasswordReset(values.email);
      setSubmitted(true);
      toast.success("Check your inbox for a reset link.");
    } catch (error) {
      setServerError(error);
    } finally {
      setSubmitting(false);
    }
  }

  if (submitted) {
    return (
      <div
        className="flex flex-col items-center gap-3 rounded-xl border bg-success/5 px-6 py-8 text-center"
        role="status"
      >
        <span className="flex size-11 items-center justify-center rounded-full bg-success/10 text-success">
          <CheckCircle2 className="size-5" aria-hidden="true" />
        </span>
        <h2 className="font-heading text-base font-semibold">
          Reset link sent
        </h2>
        <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
          If an account exists for that address, we sent a link to reset the
          password. It expires shortly for your security.
        </p>
        <Button asChild variant="outline" size="sm">
          <Link href="/login">Back to sign in</Link>
        </Button>
      </div>
    );
  }

  const errors = form.formState.errors;

  return (
    <form
      noValidate
      onSubmit={form.handleSubmit(onSubmit)}
      className="space-y-5"
    >
      <FormAlert error={serverError} />

      <FormField
        label="Email address"
        name="email"
        required
        description="We will email you a secure link to choose a new password."
        error={errors.email?.message}
      >
        {(field) => (
          <Input
            {...field}
            type="email"
            autoComplete="email"
            inputMode="email"
            placeholder="you@example.com"
            disabled={submitting}
          />
        )}
      </FormField>

      <Button
        type="submit"
        className="w-full"
        size="lg"
        disabled={submitting || form.formState.isSubmitting}
      >
        {submitting ? (
          <Loader2 className="animate-spin" aria-hidden="true" />
        ) : (
          <MailCheck aria-hidden="true" />
        )}
        Send reset link
      </Button>

      <p className="text-center text-sm text-muted-foreground">
        Remembered it?{" "}
        <Link
          href="/login"
          className="font-medium text-primary underline-offset-4 outline-none hover:underline focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          Sign in
        </Link>
      </p>
    </form>
  );
}
