"use client";

import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { authService } from "@/features/auth/api/auth.service";
import { useSessionContext } from "@/features/auth/session/session-provider";
import { useToast } from "@/hooks/use-toast";
import { getQueryClient } from "@/lib/query/client";

const PROTECTED_ROUTE_PREFIXES = [
  "/dashboard",
  "/profile",
  "/settings",
  "/patient",
  "/operator",
  "/admin",
];

function isProtectedRoute(pathname: string): boolean {
  return PROTECTED_ROUTE_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`),
  );
}

/**
 * Sign out through Better Auth, clear cached private data, notify with a
 * Sonner toast and return to the public homepage.
 *
 * Shared by the navbar account menu, the mobile menu and the dashboard
 * sidebar so every logout surface behaves identically.
 */
export function useSignOut() {
  const router = useRouter();
  const pathname = usePathname();
  const toast = useToast();
  const { refetch } = useSessionContext();
  const [isSigningOut, setIsSigningOut] = useState(false);

  async function signOut() {
    if (isSigningOut) return;
    setIsSigningOut(true);

    // When signing out from a protected route, navigate to the homepage
    // immediately. Otherwise the route guard would bounce an
    // unauthenticated session to /login before the logout redirect
    // could complete.
    if (isProtectedRoute(pathname)) {
      router.replace("/");
    }

    try {
      await authService.signOut();
      getQueryClient().clear();

      // Navigate to the public homepage before the session flips to
      // "signed out", so the protected-route guard does not intercept
      // the logout redirect.
      router.replace("/");
      router.refresh();

      // Give the router a tick to commit the navigation to "/" so the
      // protected-route guard no longer sees the old pathname.
      await new Promise((resolve) => setTimeout(resolve, 0));

      try {
        await refetch({ query: { disableCookieCache: true } });
      } catch {
        // The server session is already revoked; the client revalidates on the
        // next load. A refetch failure must never trap the user in the app.
      }

      toast.success("You have been signed out.");
    } catch (error) {
      toast.error(error);
    } finally {
      setIsSigningOut(false);
    }
  }

  return { signOut, isSigningOut };
}
