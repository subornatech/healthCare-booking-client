import type { LucideIcon } from "lucide-react";
import {
  Building,
  CalendarDays,
  ChartNoAxesCombined,
  HeartPulse,
  House,
  LayoutDashboard,
  ListChecks,
  Settings,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  UserRound,
  Users,
} from "lucide-react";
import type { AppRole } from "@/types/domain";

export type NavItem = {
  label: string;
  href: string;
  description?: string;
  icon: LucideIcon;
  external?: boolean;
};

/**
 * Public marketing navigation.
 *
 * Only routes that exist in this foundation are listed; business modules add
 * their entries here as they are implemented.
 */
export const publicNavigation: NavItem[] = [
  {
    label: "Find Doctors",
    href: "/doctors",
    description: "Search verified specialists",
    icon: Stethoscope,
  },
  {
    label: "Pricing",
    href: "/pricing",
    description: "Simple, transparent plans",
    icon: ChartNoAxesCombined,
  },
  {
    label: "About",
    href: "/about",
    description: "Why we built CareSync",
    icon: HeartPulse,
  },
  {
    label: "Contact",
    href: "/contact",
    description: "Talk to our team",
    icon: Settings,
  },
];

/**
 * Primary marketing navigation rendered by the public header.
 *
 * Every destination is a real section on the landing page, so the links work
 * without introducing placeholder pages. Each section carries a matching id.
 */
export const mainNavigation: NavItem[] = [
  {
    label: "Home",
    href: "/",
    description: "CareSync overview",
    icon: House,
  },
  {
    label: "Find Specialists",
    href: "/doctors",
    description: "Search verified clinicians",
    icon: Stethoscope,
  },
  {
    label: "Clinics & Departments",
    href: "/#clinics",
    description: "Explore care teams",
    icon: Building,
  },
  {
    label: "How It Works",
    href: "/#how-it-works",
    description: "From search to follow-up",
    icon: ListChecks,
  },
  {
    label: "AI Health Assistant",
    href: "/#ai-assistant",
    description: "Prepare for every visit",
    icon: Sparkles,
  },
];

/** Secondary links available for future navigation surfaces. */
export const secondaryNavigation: NavItem[] = [
  {
    label: "For clinics",
    href: "/about",
    description: "CareSync for operators",
    icon: Stethoscope,
  },
];

export const patientNavigation: NavItem[] = [
  {
    label: "Overview",
    href: "/patient/dashboard",
    description: "Your care at a glance",
    icon: LayoutDashboard,
  },
  {
    label: "Appointments",
    href: "/patient/appointments",
    description: "Manage upcoming visits",
    icon: CalendarDays,
  },
];

export const operatorNavigation: NavItem[] = [
  {
    label: "Overview",
    href: "/operator/dashboard",
    description: "Clinic performance",
    icon: LayoutDashboard,
  },
  {
    label: "Schedule Queue",
    href: "/operator/schedule",
    description: "Coordinate schedules",
    icon: CalendarDays,
  },
];

export const adminNavigation: NavItem[] = [
  {
    label: "Overview",
    href: "/admin/dashboard",
    description: "Platform health",
    icon: LayoutDashboard,
  },
  {
    label: "Appointments",
    href: "/admin/appointments",
    description: "Platform-wide bookings",
    icon: CalendarDays,
  },
  {
    label: "Users",
    href: "/admin/users",
    description: "Manage accounts",
    icon: Users,
  },
];

export const dashboardNavigation: Record<AppRole, NavItem[]> = {
  USER: patientNavigation,
  OPERATOR: operatorNavigation,
  ADMIN: adminNavigation,
};

/** Shared account links shown under every role's navigation. */
export const dashboardUtilityNavigation: NavItem[] = [
  {
    label: "My Profile",
    href: "/profile",
    description: "Personal details and profile photo",
    icon: UserRound,
  },
  {
    label: "Settings",
    href: "/settings",
    description: "Profile and preferences",
    icon: Settings,
  },
  {
    label: "Security",
    href: "/settings#security",
    description: "Password and sessions",
    icon: ShieldCheck,
  },
];

export const dashboardRoleLabels: Record<AppRole, string> = {
  USER: "Patient",
  OPERATOR: "Operator",
  ADMIN: "Administrator",
};

export const dashboardRoleDescriptions: Record<AppRole, string> = {
  USER: "Manage your appointments and health support.",
  OPERATOR: "Coordinate clinicians, clinics, and schedules.",
  ADMIN: "Manage platform access and operational insight.",
};
