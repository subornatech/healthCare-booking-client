import type { AppRole } from "@/types/domain";

/**
 * Role-based navigation and route mapping.
 *
 * IMPORTANT: this module only controls *presentation* — which dashboard shell,
 * navigation items, and home route a role sees. It is never an authorization
 * boundary. The Express API must re-verify role and permissions on every
 * protected request using the authenticated session.
 */
export const ROLE_LABELS: Record<AppRole, string> = {
  USER: "Patient",
  OPERATOR: "Operator",
  ADMIN: "Administrator",
};

export const ROLE_DESCRIPTIONS: Record<AppRole, string> = {
  USER: "Book appointments and manage your care.",
  OPERATOR: "Run a clinic or practice and coordinate schedules.",
  ADMIN: "Manage platform access, verification, and reporting.",
};

/** Landing route for each role after sign-in. */
export const ROLE_HOME_ROUTES: Record<AppRole, string> = {
  USER: "/patient/dashboard",
  OPERATOR: "/operator/dashboard",
  ADMIN: "/admin/dashboard",
};

/** Prefixes each role is allowed to *navigate* to in the UI. */
const ROLE_ROUTE_PREFIXES: Record<AppRole, readonly string[]> = {
  USER: ["/patient", "/dashboard/patient", "/account", "/profile", "/dashboard/profile", "/settings"],
  OPERATOR: ["/operator", "/dashboard/operator", "/account", "/profile", "/dashboard/profile", "/settings"],
  ADMIN: [
    "/admin",
    "/operator",
    "/patient",
    "/dashboard/admin",
    "/dashboard/operator",
    "/dashboard/patient",
    "/account",
    "/profile",
    "/dashboard/profile",
    "/settings",
  ],
};

/**
 * Legacy `/dashboard/*` routes kept alive for existing deep links. Each maps
 * from the canonical role route to its original dashboard path.
 */
export const ROLE_ROUTE_ALIASES: Readonly<Record<string, string>> = {
  "/patient/dashboard": "/dashboard/patient",
  "/patient/appointments": "/dashboard/patient/appointments",
  "/operator/dashboard": "/dashboard/operator",
  "/operator/schedule": "/dashboard/operator/appointments",
  "/admin/dashboard": "/dashboard/admin",
  "/admin/users": "/dashboard/admin/users",
};

/** Active-state probe for sidebar links, including legacy alias routes. */
export function isRouteActive(pathname: string, href: string): boolean {
  if (pathname === href || pathname.startsWith(`${href}/`)) return true;
  const alias = ROLE_ROUTE_ALIASES[href];
  return alias ? pathname === alias : false;
}

export function isAppRole(value: unknown): value is AppRole {
  return (
    typeof value === "string" &&
    (value === "USER" || value === "OPERATOR" || value === "ADMIN")
  );
}

/** Coerce an untrusted session value into a known role, or null. */
export function normalizeRole(value: unknown): AppRole | null {
  return isAppRole(value) ? value : null;
}

export function getRoleLabel(role: AppRole | null | undefined): string {
  return role ? ROLE_LABELS[role] : "Guest";
}

/** Home route for a role, falling back to the public landing page. */
export function getRoleHomeRoute(role: AppRole | null | undefined): string {
  return role ? ROLE_HOME_ROUTES[role] : "/";
}

/**
 * Whether the UI should render a route for a role.
 *
 * Returns false for unknown roles so a malformed session can never reach a
 * privileged shell. Backend authorization remains authoritative.
 */
export function canAccessRoute(
  role: AppRole | null | undefined,
  pathname: string,
): boolean {
  if (!role) return false;

  if (pathname === "/dashboard") return true;

  return ROLE_ROUTE_PREFIXES[role].some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`),
  );
}

/** Dashboard routes a role should see in its sidebar. */
export function getRoleRoutes(role: AppRole | null | undefined): string[] {
  return role ? [...ROLE_ROUTE_PREFIXES[role]] : [];
}
