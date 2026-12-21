import { createAuthClient } from "better-auth/react";
import { env } from "@/config/env";

/**
 * Better Auth client for the external Express authentication server.
 *
 * The frontend never owns the session secret or Better Auth server instance.
 * It only communicates with the backend through the configured public URL.
 */
export const authClient = createAuthClient({
  baseURL: env.authBaseUrl,
  fetchOptions: {
    credentials: "include",
  },
  sessionOptions: {
    refetchOnWindowFocus: true,
  },
});

export type AuthClient = typeof authClient;
export type AuthSession = NonNullable<Awaited<ReturnType<typeof authClient.getSession>>>;
export type AuthUser = AuthSession["user"];
