"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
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
import { UserMenu } from "@/components/design/user-menu";
import {
  dashboardNavigation,
  dashboardUtilityNavigation,
} from "@/config/navigation";
import { useToast } from "@/hooks/use-toast";
import { useSessionContext } from "@/features/auth/session/session-provider";
import { authService } from "@/features/auth/api/auth.service";
import { getQueryClient } from "@/lib/query/client";
import { getRoleLabel } from "@/lib/rbac";

function isActivePath(pathname: string, href: string): boolean {
  if (href === "/settings") return pathname === href || pathname.startsWith(`${href}/`);
  return pathname === href || pathname.startsWith(`${href}/`);
}

function Breadcrumbs({ pathname }: { pathname: string }) {
  const segments = pathname.split("/").filter(Boolean);

  return (
    <nav aria-label="Breadcrumb" className="hidden min-w-0 items-center gap-1 md:flex">
      <Link
        href="/dashboard"
        className="text-sm text-muted-foreground outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50"
      >
        Dashboard
      </Link>
      {segments.slice(1).map((segment, index) => {
        const isLast = index === segments.length - 2;
        const label = segment
          .replace(/-/g, " ")
          .replace(/\b\w/g, (char) => char.toUpperCase());

        return (
          <Fragment key={`${segment}-${index}`}>
            <ChevronRight className="size-3.5 text-muted-foreground/60" aria-hidden="true" />
            {isLast ? (
              <span aria-current="page" className="truncate text-sm font-medium">
                {label}
              </span>
            ) : (
              <Link
                href={`/${segments.slice(0, index + 2).join("/")}`}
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
  const router = useRouter();
  const toast = useToast();
  const { role, isPending } = useSessionContext();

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

  const handleSignOut = async () => {
    try {
      await authService.signOut();
      getQueryClient().clear();
      toast.success("You have been signed out.");
      router.replace("/login");
      router.refresh();
    } catch (error) {
      toast.error(error);
    }
  };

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
                    isActive={isActivePath(pathname, item.href)}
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
                    isActive={isActivePath(pathname, item.href)}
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
              onClick={() => void handleSignOut()}
            >
              <LogOut aria-hidden="true" />
              <span>Sign out</span>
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
