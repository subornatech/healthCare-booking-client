import { NextResponse, type NextRequest } from "next/server";

/**
 * Route proxy (formerly `middleware`).
 *
 * IMPORTANT — this is a *navigation* guard, not authorization:
 *  • It only checks that a session cookie is present so anonymous users are
 *    bounced to `/login` instead of seeing an empty shell.
 *  • It never reads or trusts a role from a cookie, query string or header.
 *  • The Express API remains the only authority for what data a user may read
 *    or mutate, on every single request.
 *
 * The cookie name is configurable because Better Auth prefixes cookies in
 * production (`__Secure-…`) depending on `useSecureCookies`.
 */
const SESSION_COOKIE_CANDIDATES = [
  process.env.BETTER_AUTH_SESSION_COOKIE,
  "better-auth.session_token",
  "__Secure-better-auth.session_token",
].filter(Boolean) as string[];

const PROTECTED_PREFIXES = [
  "/dashboard",
  "/profile",
  "/settings",
  "/patient",
  "/operator",
  "/admin",
];

function isProtectedPath(pathname: string): boolean {
  return PROTECTED_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`),
  );
}

export function proxy(request: NextRequest): NextResponse {
  const { pathname } = request.nextUrl;

  if (!isProtectedPath(pathname)) {
    return NextResponse.next();
  }

  const hasSessionCookie = SESSION_COOKIE_CANDIDATES.some((name) =>
    request.cookies.has(name),
  );

  if (hasSessionCookie) {
    return NextResponse.next();
  }

  const loginUrl = new URL("/login", request.url);
  loginUrl.searchParams.set("next", pathname);

  return NextResponse.redirect(loginUrl);
}

export const config = {
  matcher: [
    "/dashboard/:path*",
    "/profile/:path*",
    "/settings/:path*",
    "/patient/:path*",
    "/operator/:path*",
    "/admin/:path*",
    "/dashboard",
    "/profile",
    "/settings",
  ],
};
