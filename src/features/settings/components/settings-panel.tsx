"use client";

import { useState } from "react";
import Link from "next/link";
import { KeyRound, Loader2, Palette, ShieldCheck, UserRound } from "lucide-react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { FormField } from "@/components/design/form-field";
import { FormAlert } from "@/components/design/form-alert";
import { RoleBadge } from "@/components/design/role-badge";
import { LoadingState } from "@/components/design/loading-states";
import { useSessionContext } from "@/features/auth/session/session-provider";
import { authClient } from "@/lib/auth/auth-client";
import { useMounted } from "@/hooks/use-mounted";
import { useToast } from "@/hooks/use-toast";
import { passwordSchema } from "@/lib/validation/validators";
import * as z from "zod";

const changePasswordSchema = z
  .object({
    currentPassword: z.string().min(1, "Enter your current password."),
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

type ChangePasswordValues = z.infer<typeof changePasswordSchema>;

const themeOptions = [
  { value: "light", label: "Light", description: "Bright clinical surfaces" },
  { value: "dark", label: "Dark", description: "Low-light environments" },
  { value: "system", label: "System", description: "Follow your device" },
] as const;

/**
 * Account settings: profile snapshot, appearance and password change.
 * Client Component — reads live session state and browser theme.
 */
export function SettingsPanel() {
  const { user, role, isPending } = useSessionContext();
  const mounted = useMounted();
  const { theme, setTheme } = useTheme();

  if (isPending) return <LoadingState label="Loading your settings…" />;

  return (
    <Tabs defaultValue="profile" className="w-full max-w-3xl">
      <TabsList>
        <TabsTrigger value="profile">
          <UserRound aria-hidden="true" />
          Profile
        </TabsTrigger>
        <TabsTrigger value="appearance">
          <Palette aria-hidden="true" />
          Appearance
        </TabsTrigger>
        <TabsTrigger value="security">
          <ShieldCheck aria-hidden="true" />
          Security
        </TabsTrigger>
      </TabsList>

      <TabsContent value="profile" className="mt-4">
        <Card className="shadow-soft">
          <CardHeader>
            <CardTitle>Profile</CardTitle>
            <CardDescription>
              Account details as reported by the authentication server.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <dl className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1">
                <dt className="text-xs font-medium text-muted-foreground">
                  Name
                </dt>
                <dd className="text-sm font-medium">{user?.name ?? "—"}</dd>
              </div>
              <div className="space-y-1">
                <dt className="text-xs font-medium text-muted-foreground">
                  Email
                </dt>
                <dd className="text-sm font-medium">{user?.email ?? "—"}</dd>
              </div>
              <div className="space-y-1">
                <dt className="text-xs font-medium text-muted-foreground">
                  Role
                </dt>
                <dd>
                  {role ? (
                    <RoleBadge role={role} />
                  ) : (
                    <span className="text-sm">—</span>
                  )}
                </dd>
              </div>
              <div className="space-y-1">
                <dt className="text-xs font-medium text-muted-foreground">
                  Email verified
                </dt>
                <dd className="text-sm font-medium">
                  {user?.emailVerified ? "Verified" : "Not verified"}
                </dd>
              </div>
            </dl>
            <p className="text-xs text-muted-foreground">
              Roles shown here are for navigation only. The API re-checks your
              permissions on every protected request.
            </p>
            <Button asChild variant="outline">
              <Link href="/profile">
                <UserRound aria-hidden="true" />
                Edit profile and photo
              </Link>
            </Button>
          </CardContent>
        </Card>
      </TabsContent>

      <TabsContent value="appearance" className="mt-4">
        <Card className="shadow-soft">
          <CardHeader>
            <CardTitle>Appearance</CardTitle>
            <CardDescription>
              Choose how CareSync looks on this device.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <RadioGroup
              value={mounted ? (theme ?? "system") : "system"}
              onValueChange={(value) => setTheme(value)}
              className="grid gap-3 sm:grid-cols-3"
            >
              {themeOptions.map((option) => (
                <Label
                  key={option.value}
                  htmlFor={`theme-${option.value}`}
                  className="flex cursor-pointer flex-col gap-1 rounded-xl border p-4 transition-colors has-[[data-state=checked]]:border-primary has-[[data-state=checked]]:bg-primary/5"
                >
                  <span className="flex items-center gap-2 text-sm font-medium">
                    <RadioGroupItem
                      id={`theme-${option.value}`}
                      value={option.value}
                      className="pointer-events-none"
                    />
                    {option.label}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    {option.description}
                  </span>
                </Label>
              ))}
            </RadioGroup>
          </CardContent>
        </Card>
      </TabsContent>

      <TabsContent value="security" className="mt-4">
        <ChangePasswordCard />
      </TabsContent>
    </Tabs>
  );
}

function ChangePasswordCard() {
  const toast = useToast();
  const [serverError, setServerError] = useState<unknown>(null);
  const [submitting, setSubmitting] = useState(false);
  const [values, setValues] = useState<ChangePasswordValues>({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  function update<K extends keyof ChangePasswordValues>(
    key: K,
    value: ChangePasswordValues[K],
  ) {
    setValues((previous) => ({ ...previous, [key]: value }));
    setErrors((previous) => {
      if (!(key in previous)) return previous;
      const next = { ...previous };
      delete next[key as string];
      return next;
    });
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setServerError(null);

    const parsed = changePasswordSchema.safeParse(values);
    if (!parsed.success) {
      const fieldErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path.join(".") || "_root";
        if (!(key in fieldErrors)) fieldErrors[key] = issue.message;
      }
      setErrors(fieldErrors);
      return;
    }

    setSubmitting(true);
    try {
      const result = await authClient.changePassword({
        currentPassword: parsed.data.currentPassword,
        newPassword: parsed.data.newPassword,
      });

      if (result.error) {
        throw new Error(result.error.message ?? "We could not change the password.");
      }

      setValues({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
      });
      toast.success("Your password has been changed.");
    } catch (error) {
      setServerError(error);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <Card className="shadow-soft">
      <CardHeader>
        <CardTitle>Change password</CardTitle>
        <CardDescription>
          Choose a password you do not use anywhere else.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} noValidate className="space-y-5">
          <FormAlert error={serverError} />

          <FormField
            label="Current password"
            name="currentPassword"
            required
            error={errors.currentPassword}
          >
            {(field) => (
              <Input
                {...field}
                type="password"
                autoComplete="current-password"
                value={values.currentPassword}
                onChange={(event) => update("currentPassword", event.target.value)}
                disabled={submitting}
              />
            )}
          </FormField>

          <FormField
            label="New password"
            name="newPassword"
            required
            description="At least 8 characters, including a letter and a number."
            error={errors.newPassword}
          >
            {(field) => (
              <Input
                {...field}
                type="password"
                autoComplete="new-password"
                value={values.newPassword}
                onChange={(event) => update("newPassword", event.target.value)}
                disabled={submitting}
              />
            )}
          </FormField>

          <FormField
            label="Confirm new password"
            name="confirmPassword"
            required
            error={errors.confirmPassword}
          >
            {(field) => (
              <Input
                {...field}
                type="password"
                autoComplete="new-password"
                value={values.confirmPassword}
                onChange={(event) => update("confirmPassword", event.target.value)}
                disabled={submitting}
              />
            )}
          </FormField>

          <Button type="submit" disabled={submitting}>
            {submitting ? (
              <Loader2 className="animate-spin" aria-hidden="true" />
            ) : (
              <KeyRound aria-hidden="true" />
            )}
            Update password
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
