import type { LucideIcon } from "lucide-react";
import { CalendarDays, LayoutDashboard, Settings } from "lucide-react";
import { mainNavigation, type NavItem } from "@/config/navigation";
import type { AppRole } from "@/types/domain";

/**
 * CareSync navigation configuration.
 *
 * Everything here is presentation data derived from the session role. The
 * Express API still authorizes every protected request.
 */

/** The five primary public links. */
export const navigationItems: NavItem[] = mainNavigation;

/** Brand identity shared by the navbar and the logo lockup. */
export const brandConfig = {
  name: "CareSync",
  tagline: "Your Health. Our Priority.",
  colors: {
    primary: "#0F766E",
    secondary: "#14B8A6",
    background: "#F8FAFC",
    text: "#0F172A",
  },
} as const;

/** Signed-out auth actions. */
export const authNavigation = {
  login: { label: "Login", href: "/login" },
  register: { label: "Register", href: "/register" },
} as const;

export type NavDestination = {
  label: string;
  href: string;
  icon: LucideIcon;
};

export type RoleMenuDestinations = {
  dashboard: NavDestination;
  workspace: NavDestination;
};

/**
 * Role → account dropdown destinations.
 *
 * Keyed by the normalized Better Auth role; never by a hardcoded user.
 *   ADMIN    → /admin/dashboard    · /admin/appointments
 *   OPERATOR → /operator/dashboard · /operator/schedule
 *   USER     → /patient/dashboard  · /patient/appointments
 */
export const roleMenuDestinations: Record<AppRole, RoleMenuDestinations> = {
  ADMIN: {
    dashboard: {
      label: "Dashboard",
      href: "/admin/dashboard",
      icon: LayoutDashboard,
    },
    workspace: {
      label: "Appointments",
      href: "/admin/appointments",
      icon: CalendarDays,
    },
  },
  OPERATOR: {
    dashboard: {
      label: "Dashboard",
      href: "/operator/dashboard",
      icon: LayoutDashboard,
    },
    workspace: {
      label: "Schedule Queue",
      href: "/operator/schedule",
      icon: CalendarDays,
    },
  },
  USER: {
    dashboard: {
      label: "Dashboard",
      href: "/patient/dashboard",
      icon: LayoutDashboard,
    },
    workspace: {
      label: "My Appointments",
      href: "/patient/appointments",
      icon: CalendarDays,
    },
  },
};

export const profileSettingsItem: NavDestination = {
  label: "Profile Settings",
  href: "/settings",
  icon: Settings,
};

/** Shared premium call-to-action treatment for Register / primary actions. */
export const navbarCtaClass =
  "bg-gradient-to-r from-brand to-brand-accent text-white shadow-[0_10px_24px_-12px_rgba(8,127,115,0.7)] transition-all duration-200 hover:from-[#0b5f59] hover:to-[#0fa595] hover:shadow-[0_14px_28px_-12px_rgba(8,127,115,0.75)] focus-visible:ring-brand-accent/40";

/**
 * Active public destination for the current location.
 *
 * Landing-page anchors win over Home when the hash matches a real section so
 * only one link is ever marked current.
 */
export function getActiveNavHref(
  pathname: string,
  hash: string,
): string | null {
  if (pathname !== "/") {
    const directMatch = navigationItems.find(
      (item) =>
        !item.href.includes("#") &&
        (pathname === item.href || pathname.startsWith(`${item.href}/`)),
    );
    return directMatch ? directMatch.href : null;
  }

  if (hash) {
    const hashHref = `/${hash}`;
    if (navigationItems.some((item) => item.href === hashHref)) {
      return hashHref;
    }
  }

  return "/";
}

/** Two-letter avatar fallback from a display name or email. */
export function getInitials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]!.toUpperCase())
    .join("");
}
