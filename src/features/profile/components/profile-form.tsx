"use client";

import { useEffect, useRef, useState, type ChangeEvent } from "react";
import {
  BriefcaseMedical,
  ImagePlus,
  Loader2,
  Lock,
  Mail,
  Save,
  ShieldCheck,
} from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { FormAlert } from "@/components/design/form-alert";
import { FormField } from "@/components/design/form-field";
import { LoadingState } from "@/components/design/loading-states";
import { RoleBadge } from "@/components/design/role-badge";
import { ErrorState } from "@/components/design/states";
import { useSessionContext } from "@/features/auth/session/session-provider";
import {
  fileToDataUrl,
  profileSchema,
  validateProfileImageFile,
  type ProfileValues,
} from "@/features/profile/schemas/profile.schema";
import {
  useProfileQuery,
  useUpdateProfileMutation,
  useUploadProfileImageMutation,
} from "@/features/profile/hooks/use-profile";
import { useToast } from "@/hooks/use-toast";
import { getErrorMessage } from "@/lib/api/error";
import { getInitials } from "@/lib/format";
import { ROLE_LABELS, normalizeRole } from "@/lib/rbac";
import { useZodForm } from "@/lib/form/use-zod-form";

const emptyValues: ProfileValues = { name: "", phone: "", bio: "" };

/**
 * Profile editor.
 *
 * - Loads the authenticated user from `GET /users/me` (never localStorage).
 * - Saves name / phone / bio through `PATCH /users/me`.
 * - Uploads the avatar as a base64 data URL to `POST /uploads/profile-image`
 *   so the ImgBB API key stays on the server.
 * - Email and role are displayed read-only.
 */
export function ProfileForm() {
  const toast = useToast();
  const { user: sessionUser, refetch: refetchSession } = useSessionContext();
  const profileQuery = useProfileQuery();
  const updateMutation = useUpdateProfileMutation();
  const uploadMutation = useUploadProfileImageMutation();

  const [serverError, setServerError] = useState<unknown>(null);
  const [imageError, setImageError] = useState<string | null>(null);
  const [localPreview, setLocalPreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const form = useZodForm(profileSchema, {
    defaultValues: emptyValues,
  });

  const profile = profileQuery.data;

  useEffect(() => {
    if (!profile) return;
    form.reset({
      name: profile.name ?? "",
      phone: profile.phone ?? "",
      bio: profile.bio ?? "",
    });
  }, [profile, form]);

  if (profileQuery.isPending) {
    return <LoadingState label="Loading your profile…" />;
  }

  if (profileQuery.isError || !profile) {
    return (
      <ErrorState
        title="We could not load your profile"
        description={getErrorMessage(
          profileQuery.error,
          "Your profile could not be loaded. Please try again.",
        )}
        onRetry={() => void profileQuery.refetch()}
      />
    );
  }

  const role = normalizeRole(profile.role);
  const displayName = profile.name || profile.email || "Account";
  const avatarSrc =
    localPreview || profile.image || sessionUser?.image || undefined;
  const uploading = uploadMutation.isPending;
  const saving = updateMutation.isPending;
  const errors = form.formState.errors;

  async function handleAvatarChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    // Allow selecting the same file again after an error.
    event.target.value = "";
    if (!file) return;

    const validationError = validateProfileImageFile(file);
    if (validationError) {
      setImageError(validationError);
      toast.error(validationError);
      return;
    }

    setImageError(null);
    try {
      const dataUrl = await fileToDataUrl(file);
      setLocalPreview(dataUrl);
      const result = await uploadMutation.mutateAsync(dataUrl);
      setLocalPreview(result.url);
      await refetchSession();
      toast.success("Profile photo updated.");
    } catch (error) {
      setLocalPreview(null);
      const message = getErrorMessage(error, "The image could not be uploaded.");
      setImageError(message);
      toast.error(error);
    }
  }

  async function onSubmit(values: ProfileValues) {
    setServerError(null);
    try {
      const updated = await updateMutation.mutateAsync(values);
      form.reset({
        name: updated.name ?? "",
        phone: updated.phone ?? "",
        bio: updated.bio ?? "",
      });
      await refetchSession();
      toast.success("Profile updated.");
    } catch (error) {
      setServerError(error);
      toast.error(error);
    }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
      {/* Avatar + read-only account identity */}
      <div className="space-y-5">
        <Card className="shadow-soft">
          <CardHeader>
            <CardTitle className="text-base">Profile photo</CardTitle>
            <CardDescription>
              Shown in the navbar and across your workspace.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-4">
              <Avatar className="size-20 ring-2 ring-primary/15">
                <AvatarImage src={avatarSrc} alt={`Portrait of ${displayName}`} />
                <AvatarFallback className="bg-gradient-to-br from-brand to-brand-accent text-xl font-semibold text-white">
                  {getInitials(displayName)}
                </AvatarFallback>
              </Avatar>
              <div className="space-y-1">
                <p className="font-heading text-base font-semibold">
                  {displayName}
                </p>
                {role && <RoleBadge role={role} />}
              </div>
            </div>

            <input
              ref={fileInputRef}
              id="profile-avatar"
              type="file"
              accept="image/png,image/jpeg,image/webp,image/gif"
              className="sr-only"
              onChange={(event) => void handleAvatarChange(event)}
              disabled={uploading}
            />

            <Button
              type="button"
              variant="outline"
              onClick={() => fileInputRef.current?.click()}
              disabled={uploading}
              aria-describedby="profile-avatar-help"
            >
              {uploading ? (
                <Loader2 className="animate-spin" aria-hidden="true" />
              ) : (
                <ImagePlus aria-hidden="true" />
              )}
              {uploading ? "Uploading photo…" : "Change photo"}
            </Button>

            {imageError && (
              <p role="alert" className="text-sm text-destructive">
                {imageError}
              </p>
            )}

            <p
              id="profile-avatar-help"
              className="text-xs leading-relaxed text-muted-foreground"
            >
              PNG, JPEG, WebP or GIF up to 5 MB. The image is uploaded through
              the CareSync server to ImgBB; the API key never reaches your
              browser.
            </p>
          </CardContent>
        </Card>

        <Card className="shadow-soft">
          <CardHeader>
            <CardTitle className="text-base">Account identity</CardTitle>
            <CardDescription>
              Managed by your account and read-only here.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="profile-email-readonly" className="gap-1.5">
                <Mail className="size-3.5" aria-hidden="true" />
                Email
              </Label>
              <Input
                id="profile-email-readonly"
                value={profile.email}
                readOnly
                disabled
                aria-readonly="true"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="profile-role-readonly" className="gap-1.5">
                <ShieldCheck className="size-3.5" aria-hidden="true" />
                Role
              </Label>
              <Input
                id="profile-role-readonly"
                value={role ? ROLE_LABELS[role] : profile.role}
                readOnly
                disabled
                aria-readonly="true"
              />
            </div>
            <p className="flex items-start gap-2 text-xs leading-relaxed text-muted-foreground">
              <Lock className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
              Email and role cannot be edited from this form. Role changes are
              handled on the server by an administrator.
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Editable profile fields */}
      <Card className="shadow-soft">
        <CardHeader>
          <CardTitle className="text-base">Personal information</CardTitle>
          <CardDescription>
            Update how your name, phone number and bio appear to your care
            team.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form
            noValidate
            onSubmit={form.handleSubmit(onSubmit)}
            className="space-y-5"
            aria-label="Edit profile"
          >
            <FormAlert error={serverError} />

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
                  placeholder="Your full name"
                  className="h-9"
                  disabled={saving}
                />
              )}
            </FormField>

            <FormField
              label="Phone"
              name="phone"
              description="Optional. Used for appointment coordination."
              error={errors.phone?.message}
            >
              {(field) => (
                <Input
                  {...form.register("phone")}
                  {...field}
                  type="tel"
                  autoComplete="tel"
                  inputMode="tel"
                  placeholder="+880 1XXX XXXXXX"
                  className="h-9"
                  disabled={saving}
                />
              )}
            </FormField>

            <FormField
              label="Bio"
              name="bio"
              description="A short introduction for your care team (max 1000 characters)."
              error={errors.bio?.message}
            >
              {(field) => (
                <Textarea
                  {...form.register("bio")}
                  {...field}
                  rows={5}
                  placeholder="Tell your care team about your health background or preferences."
                  disabled={saving}
                />
              )}
            </FormField>

            <div className="flex flex-wrap items-center gap-3">
              <Button
                type="submit"
                size="lg"
                disabled={saving || form.formState.isSubmitting}
              >
                {saving ? (
                  <Loader2 className="animate-spin" aria-hidden="true" />
                ) : (
                  <Save aria-hidden="true" />
                )}
                {saving ? "Saving…" : "Save changes"}
              </Button>
              <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                <BriefcaseMedical className="size-3.5" aria-hidden="true" />
                Identity is always verified by the server session.
              </span>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
