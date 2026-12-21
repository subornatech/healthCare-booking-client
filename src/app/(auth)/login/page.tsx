import type { Metadata } from "next";
import { Suspense } from "react";
import { LoginForm } from "@/features/auth/components/login-form";
import { LoadingState } from "@/components/design/loading-states";

export const metadata: Metadata = {
  title: "Sign in",
  description: "Sign in to your CareSync workspace.",
  robots: { index: false, follow: false },
};

export default function LoginPage() {
  return (
    <div className="space-y-6">
      <div className="space-y-1.5 text-center">
        <h1 className="font-heading text-2xl font-semibold tracking-tight">
          Welcome back
        </h1>
        <p className="text-sm text-muted-foreground">
          Sign in to continue to your workspace.
        </p>
      </div>

      {/* `useSearchParams` inside the form requires a Suspense boundary. */}
      <Suspense fallback={<LoadingState label="Preparing sign in…" />}>
        <LoginForm />
      </Suspense>
    </div>
  );
}
