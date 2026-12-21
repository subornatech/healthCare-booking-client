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
  USER: "/dashboard/patient",
  OPERATOR: "/dashboard/operator",
  ADMIN: "/dashboard/admin",
};

/** Prefixes each role is allowed to *navigate* to in the UI. */
const ROLE_ROUTE_PREFIXES: Record<AppRole, readonly string[]> = {
  USER: ["/dashboard/patient", "/account", "/settings"],
  OPERATOR: ["/dashboard/operator", "/account", "/settings"],
  ADMIN: ["/dashboard/admin", "/dashboard/operator", "/dashboard/patient", "/account", "/settings"],
};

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
