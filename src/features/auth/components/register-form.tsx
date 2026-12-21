"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Loader2, UserPlus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  RadioGroup,
  RadioGroupItem,
} from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { FormField } from "@/components/design/form-field";
import { FormAlert } from "@/components/design/form-alert";
import { SocialSignIn } from "@/features/auth/components/social-sign-in";
import { authService } from "@/features/auth/api/auth.service";
import {
  registerSchema,
  type RegisterValues,
} from "@/features/auth/schemas/auth.schema";
import { useZodForm } from "@/lib/form/use-zod-form";
import { useSessionContext } from "@/features/auth/session/session-provider";
import { useToast } from "@/hooks/use-toast";

const accountTypes = [
  {
    value: "USER",
    title: "I need care",
    description: "Book appointments and manage visits as a patient.",
  },
  {
    value: "OPERATOR",
    title: "I run a clinic",
    description: "Onboard doctors and coordinate schedules.",
  },
] as const;

/**
 * Account creation.
 *
 * The chosen account type is sent as `role`; the Express API decides whether
 * to accept and how to map it (ADMIN accounts are never self-serve).
 */
export function RegisterForm() {
  const router = useRouter();
  const toast = useToast();
  const { refetch } = useSessionContext();
  const [serverError, setServerError] = useState<unknown>(null);
  const [submitting, setSubmitting] = useState(false);

  const form = useZodForm(registerSchema, {
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
      role: "USER",
    },
  });

  async function onSubmit(values: RegisterValues) {
    setServerError(null);
    setSubmitting(true);

    try {
      await authService.signUp({
        name: values.name,
        email: values.email,
        password: values.password,
        role: values.role,
      });
      await refetch({ query: { disableCookieCache: true } });
      toast.success("Your CareSync account is ready.");
      router.replace("/dashboard");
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
      <SocialSignIn callbackURL="/dashboard" />

      <div className="flex items-center gap-3" aria-hidden="true">
        <span className="h-px flex-1 bg-border" />
        <span className="text-xs uppercase tracking-wide text-muted-foreground">
          or sign up with email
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
          label="I am registering as"
          name="role"
          error={errors.role?.message}
        >
          {(field) => (
            <RadioGroup
              id={field.id}
              name={field.name}
              aria-describedby={field["aria-describedby"]}
              defaultValue="USER"
              value={form.watch("role")}
              onValueChange={(value) =>
                form.setValue("role", value as "USER" | "OPERATOR", {
                  shouldValidate: true,
                })
              }
              className="grid gap-3 sm:grid-cols-2"
            >
              {accountTypes.map((type) => (
                <Label
                  key={type.value}
                  htmlFor={`role-${type.value}`}
                  className="flex cursor-pointer flex-col gap-1 rounded-xl border p-3.5 transition-colors has-[[data-state=checked]]:border-primary has-[[data-state=checked]]:bg-primary/5 has-[[data-state=checked]]:shadow-soft"
                >
                  <span className="flex items-center gap-2 text-sm font-medium">
                    <RadioGroupItem
                      id={`role-${type.value}`}
                      value={type.value}
                      className="pointer-events-none"
                    />
                    {type.title}
                  </span>
                  <span className="text-xs leading-relaxed text-muted-foreground">
                    {type.description}
                  </span>
                </Label>
              ))}
            </RadioGroup>
          )}
        </FormField>

        <FormField
          label="Full name"
          name="name"
          required
          error={errors.name?.message}
        >
          {(field) => (
            <Input
              {...form.register("name")}
              {...field}
              type="text"
              autoComplete="name"
              placeholder="Jordan Lee"
              disabled={submitting}
            />
          )}
        </FormField>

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
          description="At least 6 characters, with an uppercase and a lowercase letter."
          error={errors.password?.message}
        >
          {(field) => (
            <Input
              {...form.register("password")}
              {...field}
              type="password"
              autoComplete="new-password"
              placeholder="••••••••"
              disabled={submitting}
            />
          )}
        </FormField>

        <FormField
          label="Confirm password"
          name="confirmPassword"
          required
          error={errors.confirmPassword?.message}
        >
          {(field) => (
            <Input
              {...form.register("confirmPassword")}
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
            <UserPlus aria-hidden="true" />
          )}
          Create account
        </Button>
      </form>

      <p className="text-center text-sm text-muted-foreground">
        Already have an account?{" "}
        <Link
          href="/login"
          className="font-medium text-primary underline-offset-4 outline-none hover:underline focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          Sign in
        </Link>
      </p>
    </div>
  );
}
