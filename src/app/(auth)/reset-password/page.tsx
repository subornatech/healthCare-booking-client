import type { Metadata } from "next";
import { Suspense } from "react";
import { ResetPasswordForm } from "@/features/auth/components/reset-password-form";
import { LoadingState } from "@/components/design/loading-states";

export const metadata: Metadata = {
  title: "Choose a new password",
  description: "Set a new password for your CareSync account.",
  robots: { index: false, follow: false },
};

export default function ResetPasswordPage() {
  return (
    <div className="space-y-6">
      <div className="space-y-1.5 text-center">
        <h1 className="font-heading text-2xl font-semibold tracking-tight">
          Choose a new password
        </h1>
        <p className="text-sm text-muted-foreground">
          Your reset link is single-use and expires shortly.
        </p>
      </div>

      {/* The token is read from search params, so the form needs Suspense. */}
      <Suspense fallback={<LoadingState label="Validating link…" />}>
        <ResetPasswordForm />
      </Suspense>
    </div>
  );
}
