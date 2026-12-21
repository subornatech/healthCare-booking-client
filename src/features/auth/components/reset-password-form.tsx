"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { KeyRound, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { FormField } from "@/components/design/form-field";
import { FormAlert } from "@/components/design/form-alert";
import { ErrorState } from "@/components/design/states";
import { authService } from "@/features/auth/api/auth.service";
import { useZodForm } from "@/lib/form/use-zod-form";
import { passwordSchema } from "@/lib/validation/validators";
import { useToast } from "@/hooks/use-toast";
import * as z from "zod";

const resetPasswordSchema = z
  .object({
    newPassword: passwordSchema,
    confirmPassword: z.string().min(1, "Confirm your new password."),
  })
  .superRefine(({ confirmPassword, newPassword }, ctx) => {
    if (confirmPassword !== newPassword) {
      ctx.addIssue({
        code: "custom",
        path: ["confirmPassword"],
        message: "Passwords do not match.",
      });
    }
  });

type ResetPasswordValues = z.infer<typeof resetPasswordSchema>;

/**
 * Set a new password from an emailed reset token.
 *
 * The token is issued by the Express auth server; this page only submits it.
 */
export function ResetPasswordForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const toast = useToast();
  const [serverError, setServerError] = useState<unknown>(null);
  const [submitting, setSubmitting] = useState(false);

  const token = searchParams.get("token");

  const form = useZodForm(resetPasswordSchema, {
    defaultValues: { newPassword: "", confirmPassword: "" },
  });

  async function onSubmit(values: ResetPasswordValues) {
    if (!token) return;

    setServerError(null);
    setSubmitting(true);

    try {
      await authService.resetPassword({
        token,
        newPassword: values.newPassword,
      });
      toast.success("Your password has been updated.");
      router.replace("/login");
      router.refresh();
    } catch (error) {
      setServerError(error);
    } finally {
      setSubmitting(false);
    }
  }

  if (!token) {
    return (
      <ErrorState
        title="Reset link is incomplete"
        description="This page needs a valid token from your reset email. Request a new link to continue."
        onRetry={() => router.replace("/forgot-password")}
      />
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
        label="New password"
        name="newPassword"
        required
        description="At least 8 characters, including a letter and a number."
        error={errors.newPassword?.message}
      >
        {(field) => (
          <Input
            {...field}
            type="password"
            autoComplete="new-password"
            placeholder="••••••••"
            disabled={submitting}
          />
        )}
      </FormField>

      <FormField
        label="Confirm new password"
        name="confirmPassword"
        required
        error={errors.confirmPassword?.message}
      >
        {(field) => (
          <Input
            {...field}
            type="password"
            autoComplete="new-password"
            placeholder="••••••••"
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
          <KeyRound aria-hidden="true" />
        )}
        Update password
      </Button>

      <p className="text-center text-sm text-muted-foreground">
        Need a new link?{" "}
        <Link
          href="/forgot-password"
          className="font-medium text-primary underline-offset-4 outline-none hover:underline focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          Request another
        </Link>
      </p>
    </form>
  );
}
