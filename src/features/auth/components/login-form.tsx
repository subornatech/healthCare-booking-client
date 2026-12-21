"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { Loader2, LogIn } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { FormField } from "@/components/design/form-field";
import { FormAlert } from "@/components/design/form-alert";
import { SocialSignIn } from "@/features/auth/components/social-sign-in";
import { authService } from "@/features/auth/api/auth.service";
import { loginSchema, type LoginValues } from "@/features/auth/schemas/auth.schema";
import { useZodForm } from "@/lib/form/use-zod-form";
import { useSessionContext } from "@/features/auth/session/session-provider";
import { useToast } from "@/hooks/use-toast";

/**
 * Email + password sign-in.
 *
 * On success the session is refetched from the auth server before navigating,
 * so the dashboard guard never sees a stale "signed out" state.
 */
export function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const toast = useToast();
  const { refetch } = useSessionContext();
  const [serverError, setServerError] = useState<unknown>(null);
  const [submitting, setSubmitting] = useState(false);

  const form = useZodForm(loginSchema, {
    defaultValues: { email: "", password: "" },
  });

  const nextPath = searchParams.get("next") || "/dashboard";

  async function onSubmit(values: LoginValues) {
    setServerError(null);
    setSubmitting(true);

    try {
      await authService.signIn(values);
      await refetch({ query: { disableCookieCache: true } });
      toast.success("Welcome back to CareSync.");
      router.replace(nextPath);
      router.refresh();
    } catch (error) {
      setServerError(error);
    } finally {
      setSubmitting(false);
    }
  }

  const errors = form.formState.errors;

  return (
    <div className="space-y-6">
      <SocialSignIn />

      <div className="flex items-center gap-3" aria-hidden="true">
        <span className="h-px flex-1 bg-border" />
        <span className="text-xs uppercase tracking-wide text-muted-foreground">
          or continue with email
        </span>
        <span className="h-px flex-1 bg-border" />
      </div>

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
          error={errors.email?.message}
        >
          {(field) => (
            <Input
              {...form.register("email")}
              {...field}
              type="email"
              autoComplete="email"
              inputMode="email"
              placeholder="you@example.com"
              disabled={submitting}
            />
          )}
        </FormField>

        <FormField
          label="Password"
          name="password"
          required
          error={errors.password?.message}
        >
          {(field) => (
            <Input
              {...form.register("password")}
              {...field}
              type="password"
              autoComplete="current-password"
              placeholder="••••••••"
              disabled={submitting}
            />
          )}
        </FormField>

        <div className="flex items-center justify-between gap-3">
          <Link
            href="/forgot-password"
            className="text-sm text-primary underline-offset-4 outline-none hover:underline focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            Forgot password?
          </Link>
        </div>

        <Button
          type="submit"
          className="w-full"
          size="lg"
          disabled={submitting || form.formState.isSubmitting}
        >
          {submitting ? (
            <Loader2 className="animate-spin" aria-hidden="true" />
          ) : (
            <LogIn aria-hidden="true" />
          )}
          Sign in
        </Button>
      </form>

      <p className="text-center text-sm text-muted-foreground">
        New to CareSync?{" "}
        <Link
          href="/register"
          className="font-medium text-primary underline-offset-4 outline-none hover:underline focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          Create an account
        </Link>
      </p>
    </div>
  );
}
