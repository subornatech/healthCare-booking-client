"use client";

import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { authService } from "@/features/auth/api/auth.service";

/**
 * OAuth entry point.
 *
 * Google must be enabled on the Express Better Auth instance; when it is not,
 * the auth server returns a readable error that is surfaced as a toast.
 */
export function SocialSignIn({ callbackURL = "/dashboard" }: { callbackURL?: string }) {
  const toast = useToast();

  async function handleGoogle() {
    try {
      await authService.signInWithGoogle(callbackURL);
    } catch (error) {
      toast.error(error);
    }
  }

  return (
    <Button
      type="button"
      variant="outline"
      size="lg"
      className="w-full"
      onClick={() => void handleGoogle()}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="size-4"
        fill="currentColor"
      >
        <path d="M21.35 11.1H12v2.98h5.35c-.23 1.4-1.66 4.12-5.35 4.12-3.22 0-5.85-2.67-5.85-5.96S8.78 6.28 12 6.28c1.83 0 3.06.78 3.76 1.45l2.56-2.47C16.68 3.6 14.56 2.7 12 2.7 6.98 2.7 2.9 6.78 2.9 11.8s4.08 9.1 9.1 9.1c5.25 0 8.74-3.69 8.74-8.88 0-.6-.06-1.05-.14-1.5Z" />
      </svg>
      Continue with Google
    </Button>
  );
}
