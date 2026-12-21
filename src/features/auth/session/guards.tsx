"use client";

import { useRouter, usePathname } from "next/navigation";
import { useEffect, type ReactNode } from "react";
import { Spinner } from "@/components/ui/spinner";
import { useSessionContext } from "@/features/auth/session/session-provider";
import { canAccessRoute, getRoleHomeRoute, normalizeRole } from "@/lib/rbac";

function AccessPending({ label }: { label: string }) {
  return (
    <div
      className="flex min-h-[50vh] w-full flex-col items-center justify-center gap-3 text-muted-foreground"
      role="status"
      aria-live="polite"
    >
      <Spinner className="size-6" />
      <p className="text-sm">{label}</p>
    </div>
  );
}

/**
 * Client-side route guard for authenticated areas.
 *
 * This is a *navigation* guard only: it prevents users from seeing a shell
 * they should not reach. The Express API still authorizes every data request.
 */
export function RequireAuth({
  children,
  redirectTo = "/login",
  fallbackLabel = "Checking your session…",
}: {
  children: ReactNode;
  redirectTo?: string;
  fallbackLabel?: string;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const { isAuthenticated, isPending } = useSessionContext();

  useEffect(() => {
    if (isPending) return;

    if (!isAuthenticated) {
      const next = encodeURIComponent(pathname);
      router.replace(`${redirectTo}?next=${next}`);
    }
  }, [isAuthenticated, isPending, pathname, redirectTo, router]);

  if (isPending) return <AccessPending label={fallbackLabel} />;
  if (!isAuthenticated) return null;

  return <>{children}</>;
}

/**
 * Client-side role guard.
 *
 * Unknown or mismatched roles are redirected to their safe home route instead
 * of rendering privileged UI. Backend authorization is still required.
 */
export function RequireRole({
  children,
  roles,
  redirectTo,
}: {
  children: ReactNode;
  roles: readonly string[];
  redirectTo?: string;
}) {
  const router = useRouter();
  const { role, isPending } = useSessionContext();
  const normalizedRoles = roles.map(normalizeRole).filter(Boolean) as ReturnType<
    typeof normalizeRole
  >[];

  useEffect(() => {
    if (isPending) return;

    const allowed = role !== null && normalizedRoles.includes(role);

    if (!allowed) {
      router.replace(redirectTo ?? getRoleHomeRoute(role));
    }
  }, [isPending, role, normalizedRoles, redirectTo, router]);

  if (isPending) return <AccessPending label="Loading your workspace…" />;
  if (!role || !normalizedRoles.includes(role)) return null;

  return <>{children}</>;
}

/** Route-level permission probe for rendering navigation conditionally. */
export function useCanAccessRoute(pathname: string): boolean {
  const { role } = useSessionContext();
  return canAccessRoute(role, pathname);
}

/**
 * Keeps a role out of another role's dashboard route (e.g. an Operator with a
 * stale `?next=/dashboard/patient` link). Navigation-only guard — the Express
 * API remains the authorization boundary for data.
 */
export function RequireRouteAccess({
  children,
}: {
  children: ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const { role, isPending } = useSessionContext();
  const allowed = canAccessRoute(role, pathname);

  useEffect(() => {
    if (isPending || allowed) return;
    router.replace(getRoleHomeRoute(role));
  }, [allowed, isPending, pathname, role, router]);

  if (isPending) return <AccessPending label="Loading your workspace…" />;
  if (!allowed) return null;

  return <>{children}</>;
}
