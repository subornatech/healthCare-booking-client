"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight, LogOut } from "lucide-react";
import { Fragment } from "react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarRail,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { Spinner } from "@/components/ui/spinner";
import { Logo } from "@/components/design/logo";
import { RoleBadge } from "@/components/design/role-badge";
import { ThemeToggle } from "@/components/design/theme-toggle";
import { UserMenu } from "@/components/shared/navbar/UserMenu";
import {
  dashboardNavigation,
  dashboardUtilityNavigation,
} from "@/config/navigation";
import { useSessionContext } from "@/features/auth/session/session-provider";
import { useSignOut } from "@/features/auth/session/use-sign-out";
import { getRoleLabel, isRouteActive } from "@/lib/rbac";

const ROLE_ROUTE_ROOTS = new Set(["patient", "operator", "admin"]);

function formatCrumbLabel(segment: string): string {
  if (segment === "dashboard") return "Overview";
  return segment
    .replace(/-/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

function Breadcrumbs({ pathname }: { pathname: string }) {
  const segments = pathname.split("/").filter(Boolean);
  const first = segments[0] ?? "";

  let base = "";
  let crumbs: string[];

  if (ROLE_ROUTE_ROOTS.has(first)) {
    base = `/${first}`;
    crumbs = segments.slice(1);
  } else if (first === "dashboard") {
    base = "/dashboard";
    crumbs = segments.slice(1);
  } else {
    crumbs = segments;
  }

  return (
    <nav aria-label="Breadcrumb" className="hidden min-w-0 items-center gap-1 md:flex">
      <Link
        href="/dashboard"
        className="text-sm text-muted-foreground outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50"
      >
        Dashboard
      </Link>
      {crumbs.map((segment, index) => {
        const isLast = index === crumbs.length - 1;
        const label = formatCrumbLabel(segment);
        const href = `${base}/${crumbs.slice(0, index + 1).join("/")}`;

        return (
          <Fragment key={`${segment}-${index}`}>
            <ChevronRight className="size-3.5 text-muted-foreground/60" aria-hidden="true" />
            {isLast ? (
              <span aria-current="page" className="truncate text-sm font-medium">
                {label}
              </span>
            ) : (
              <Link
                href={href}
                className="text-sm text-muted-foreground outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50"
              >
                {label}
              </Link>
            )}
          </Fragment>
        );
      })}
    </nav>
  );
}

/**
 * Authenticated application shell.
 *
 * Renders the role-aware sidebar, sticky top bar and content area. Role only
 * selects which navigation the user sees — every request behind this shell is
 * still authorized by the Express API.
 */
export function DashboardShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { role, isPending } = useSessionContext();
  const { signOut, isSigningOut } = useSignOut();

  if (isPending) {
    return (
      <div
        className="flex min-h-dvh items-center justify-center gap-3 text-muted-foreground"
        role="status"
        aria-live="polite"
      >
        <Spinner className="size-6 text-primary" />
        <p className="text-sm">Preparing your workspace…</p>
      </div>
    );
  }

  const items = role ? dashboardNavigation[role] : [];

  return (
    <SidebarProvider>
      <Sidebar collapsible="icon" variant="inset">
        <SidebarHeader>
          <div className="flex items-center justify-between gap-2 px-2 py-1">
            <Logo />
          </div>
          {role && (
            <div className="px-2 pb-1">
              <RoleBadge role={role} className="w-full justify-center" />
            </div>
          )}
        </SidebarHeader>

        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Workspace</SidebarGroupLabel>
            <SidebarMenu>
              {items.map((item) => (
                <SidebarMenuItem key={item.href}>
                  <SidebarMenuButton
                    asChild
                    isActive={isRouteActive(pathname, item.href)}
                    tooltip={item.label}
                  >
                    <Link href={item.href}>
                      <item.icon aria-hidden="true" />
                      <span>{item.label}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroup>

          <SidebarGroup>
            <SidebarGroupLabel>Account</SidebarGroupLabel>
            <SidebarMenu>
              {dashboardUtilityNavigation.map((item) => (
                <SidebarMenuItem key={item.href}>
                  <SidebarMenuButton
                    asChild
                    isActive={isRouteActive(pathname, item.href)}
                    tooltip={item.label}
                  >
                    <Link href={item.href}>
                      <item.icon aria-hidden="true" />
                      <span>{item.label}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroup>
        </SidebarContent>

        <SidebarFooter>
          <div className="flex items-center gap-2 px-2 py-1.5">
            <Button
              type="button"
              variant="ghost"
              size="sm"
              className="flex-1 justify-start gap-2 text-muted-foreground"
              disabled={isSigningOut}
              onClick={() => void signOut()}
            >
              {isSigningOut ? (
                <Spinner aria-hidden="true" />
              ) : (
                <LogOut aria-hidden="true" />
              )}
              <span>{isSigningOut ? "Logging out…" : "Logout"}</span>
            </Button>
          </div>
        </SidebarFooter>
        <SidebarRail />
      </Sidebar>

      <SidebarInset>
        <header className="sticky top-0 z-30 flex h-14 shrink-0 items-center gap-3 border-b bg-background/80 px-3 backdrop-blur-md supports-[backdrop-filter]:bg-background/60 sm:px-4">
          <SidebarTrigger />
          <Separator orientation="vertical" className="hidden h-5 md:block" />
          <Breadcrumbs pathname={pathname} />
          <div className="ml-auto flex items-center gap-1.5">
            <span className="hidden text-xs text-muted-foreground sm:inline">
              {getRoleLabel(role)}
            </span>
            <ThemeToggle />
            <UserMenu />
          </div>
        </header>

        <div className="flex-1 px-4 py-6 sm:px-6 lg:px-8">{children}</div>
      </SidebarInset>
    </SidebarProvider>
  );
}
