import { authClient } from "@/lib/auth/auth-client";
import { AuthError, readAuthErrorMessage } from "@/lib/auth/auth-error";
import { env } from "@/config/env";

type AuthResult<T> = { data: T; error: null } | { data: null; error: unknown };

function unwrap<T>(
  result: AuthResult<T>,
  fallbackMessage: string,
): T {
  if (result.error) {
    const error = result.error as {
      message?: string | null;
      status?: number | null;
      code?: string | null;
    };

    throw new AuthError(readAuthErrorMessage(error, fallbackMessage), {
      status: error.status ?? undefined,
      code: error.code ?? undefined,
      cause: result.error,
    });
  }

  return result.data as T;
}

/**
 * Authentication service.
 *
 * This is the only module allowed to talk to Better Auth. Feature code calls
 * these functions; components never import `authClient` directly.
 */
export const authService = {
  async signIn(input: { email: string; password: string; rememberMe?: boolean }) {
    const result = await authClient.signIn.email(input);
    return unwrap(result, "We could not sign you in.");
  },

  async signUp(input: {
    name: string;
    email: string;
    password: string;
    role?: "USER" | "OPERATOR";
    callbackURL?: string;
  }) {
    const result = await authClient.signUp.email(input);
    return unwrap(result, "We could not create your account.");
  },

  async signInWithGoogle(callbackURL = "/dashboard") {
    const result = await authClient.signIn.social({
      provider: "google",
      callbackURL,
    });
    return unwrap(result, "Google sign-in is unavailable right now.");
  },

  async requestPasswordReset(email: string) {
    const result = await authClient.requestPasswordReset({
      email,
      redirectTo: `${env.appUrl}/reset-password`,
    });
    return unwrap(result, "We could not send the reset email.");
  },

  async resetPassword(input: { token: string; newPassword: string }) {
    const result = await authClient.resetPassword(input);
    return unwrap(result, "We could not reset your password.");
  },

  async signOut() {
    const result = await authClient.signOut();
    return unwrap(result, "We could not sign you out.");
  },

  getSession() {
    return authClient.getSession();
  },

  refreshSession() {
    return authClient.getSession({ query: { disableCookieCache: true } });
  },
} as const;
