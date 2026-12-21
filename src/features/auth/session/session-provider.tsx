"use client";

import { createContext, useContext, useMemo } from "react";
import { authClient } from "@/lib/auth/auth-client";
import { normalizeRole } from "@/lib/rbac";
import type { AppRole } from "@/types/domain";

type Session = NonNullable<ReturnType<typeof authClient.useSession>["data"]>;
type SessionUser = Session["user"];
type SessionRecord = Session["session"];

export type SessionContextValue = {
  /** Raw Better Auth session, or null when signed out. */
  session: Session | null;
  user: SessionUser | null;
  /** Normalized application role, or null when unavailable/signed out. */
  role: AppRole | null;
  isAuthenticated: boolean;
  isPending: boolean;
  isRefetching: boolean;
  error: unknown;
  refetch: (options?: { query?: { disableCookieCache?: boolean } }) => Promise<void>;
};

const SessionContext = createContext<SessionContextValue | null>(null);

/**
 * Session provider backed by the external Better Auth server.
 *
 * The session lives in an httpOnly cookie owned by the Express API. This
 * provider only mirrors what the auth server reports; it never stores tokens
 * in localStorage and never treats client role data as authoritative.
 */
export function SessionProvider({ children }: { children: React.ReactNode }) {
  const { data, isPending, isRefetching, error, refetch } = authClient.useSession();

  const value = useMemo<SessionContextValue>(() => {
    const session = data ?? null;
    const user = session?.user ?? null;
    const role = normalizeRole((user as { role?: unknown } | null)?.role);

    return {
      session,
      user,
      role,
      isAuthenticated: Boolean(session),
      isPending,
      isRefetching,
      error,
      refetch,
    };
  }, [data, isPending, isRefetching, error, refetch]);

  return (
    <SessionContext.Provider value={value}>{children}</SessionContext.Provider>
  );
}

export function useSessionContext(): SessionContextValue {
  const context = useContext(SessionContext);

  if (!context) {
    throw new Error("useSessionContext must be used inside <SessionProvider>.");
  }

  return context;
}

/** Convenience hook for components that only need the signed-in user. */
export function useCurrentUser(): SessionUser | null {
  return useSessionContext().user;
}

export type { Session, SessionUser, SessionRecord };
