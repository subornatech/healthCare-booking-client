import type { LucideIcon } from "lucide-react";
import {
  CalendarDays,
  ChartNoAxesCombined,
  HeartPulse,
  LayoutDashboard,
  Settings,
  ShieldCheck,
  Stethoscope,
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
    href: "/dashboard/patient",
    description: "Your care at a glance",
    icon: LayoutDashboard,
  },
  {
    label: "Appointments",
    href: "/dashboard/patient/appointments",
    description: "Manage upcoming visits",
    icon: CalendarDays,
  },
];

export const operatorNavigation: NavItem[] = [
  {
    label: "Overview",
    href: "/dashboard/operator",
    description: "Clinic performance",
    icon: LayoutDashboard,
  },
  {
    label: "Appointments",
    href: "/dashboard/operator/appointments",
    description: "Coordinate schedules",
    icon: CalendarDays,
  },
];

export const adminNavigation: NavItem[] = [
  {
    label: "Overview",
    href: "/dashboard/admin",
    description: "Platform health",
    icon: LayoutDashboard,
  },
  {
    label: "Users",
    href: "/dashboard/admin/users",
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
