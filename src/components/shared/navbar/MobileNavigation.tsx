"use client";

import Link from "next/link";
import { LogOut } from "lucide-react";
import { cn } from "cn";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { Spinner } from "@/components/ui/spinner";
import { RoleBadge } from "@/components/design/role-badge";
import { ThemeToggle } from "@/components/design/theme-toggle";
import { useSessionContext } from "@/features/auth/session/session-provider";
import { useSignOut } from "@/features/auth/session/use-sign-out";
import {
  authNavigation,
  getInitials,
  navbarCtaClass,
  navigationItems,
  profileSettingsItem,
  roleMenuDestinations,
} from "./navbar.config";

type MobileNavigationProps = {
  activeHref: string | null;
  onNavigate: (href: string) => void;
};

/**
 * Contents of the mobile navigation Sheet: all five public links plus either
 * the auth CTAs or the signed-in profile summary and role destinations.
 */
export function MobileNavigation({
  activeHref,
  onNavigate,
}: MobileNavigationProps) {
  const { user, role, isAuthenticated, isPending } = useSessionContext();
  const { signOut, isSigningOut } = useSignOut();

  const destinations = role ? roleMenuDestinations[role] : null;
  const displayName = user?.name || user?.email || "Account";
  const SettingsIcon = profileSettingsItem.icon;

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <nav
        aria-label="Mobile"
        className="flex flex-1 flex-col gap-1 overflow-y-auto px-3 py-4"
      >
        {navigationItems.map((item) => {
          const Icon = item.icon;
          const active = activeHref === item.href;
          const isAnchor = item.href.includes("#");

          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => onNavigate(item.href)}
              aria-current={
                active ? (isAnchor ? "location" : "page") : undefined
              }
              className={cn(
                "flex items-center gap-3 rounded-xl px-3 py-2.5 text-[15px] font-medium text-foreground/80 outline-none transition-colors duration-200 hover:bg-brand/10 hover:text-brand focus-visible:ring-3 focus-visible:ring-brand-accent/40 dark:hover:bg-brand-accent/15 dark:hover:text-brand-accent",
                active &&
                  "bg-brand/10 text-brand dark:bg-brand-accent/15 dark:text-brand-accent",
              )}
            >
              <span
                className={cn(
                  "flex size-8 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground transition-colors",
                  active &&
                    "bg-brand text-white dark:bg-brand-accent dark:text-[#04211d]",
                )}
              >
                <Icon className="size-4" aria-hidden="true" />
              </span>
              <span className="flex-1">{item.label}</span>
              {active && (
                <span
                  aria-hidden="true"
                  className="size-1.5 rounded-full bg-brand-accent"
                />
              )}
            </Link>
          );
        })}
      </nav>

      <div className="space-y-3 border-t border-border/70 bg-muted/30 px-4 py-4">
        {isPending ? (
          <div
            role="status"
            aria-label="Checking your session"
            className="space-y-2.5"
          >
            <Skeleton className="h-14 w-full rounded-xl" />
            <Skeleton className="h-10 w-full rounded-xl" />
            <Skeleton className="h-10 w-full rounded-full" />
          </div>
        ) : isAuthenticated && user ? (
          <>
            <div className="flex items-center gap-3 rounded-xl border border-border/70 bg-card p-3">
              <Avatar className="size-10 ring-2 ring-brand-accent/30">
                <AvatarImage src={user.image ?? undefined} alt="" />
                <AvatarFallback className="bg-gradient-to-br from-brand to-brand-accent text-sm font-semibold text-white">
                  {getInitials(displayName)}
                </AvatarFallback>
              </Avatar>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-foreground">
                  {displayName}
                </p>
                <p className="truncate text-xs text-muted-foreground">
                  {user.email}
                </p>
              </div>
              {role && (
                <RoleBadge
                  role={role}
                  icon={false}
                  className="shrink-0 px-1.5 py-0 text-[10px]"
                />
              )}
            </div>

            {destinations && (
              <div className="grid gap-1.5">
                <Button
                  asChild
                  variant="outline"
                  className="h-10 justify-start gap-2 rounded-xl border-border/70 bg-card px-3 text-sm font-medium hover:border-brand/25 hover:bg-brand/10 hover:text-brand dark:hover:bg-brand-accent/15 dark:hover:text-brand-accent"
                >
                  <Link
                    href={destinations.dashboard.href}
                    onClick={() => onNavigate(destinations.dashboard.href)}
                  >
                    <destinations.dashboard.icon aria-hidden="true" />
                    {destinations.dashboard.label}
                  </Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="h-10 justify-start gap-2 rounded-xl border-border/70 bg-card px-3 text-sm font-medium hover:border-brand/25 hover:bg-brand/10 hover:text-brand dark:hover:bg-brand-accent/15 dark:hover:text-brand-accent"
                >
                  <Link
                    href={destinations.workspace.href}
                    onClick={() => onNavigate(destinations.workspace.href)}
                  >
                    <destinations.workspace.icon aria-hidden="true" />
                    {destinations.workspace.label}
                  </Link>
                </Button>
              </div>
            )}

            <Button
              asChild
              variant="ghost"
              className="h-10 w-full justify-start gap-2 rounded-xl px-3 text-sm font-medium text-foreground/80 hover:bg-brand/10 hover:text-brand dark:hover:bg-brand-accent/15 dark:hover:text-brand-accent"
            >
              <Link
                href={profileSettingsItem.href}
                onClick={() => onNavigate(profileSettingsItem.href)}
              >
                <SettingsIcon aria-hidden="true" />
                {profileSettingsItem.label}
              </Link>
            </Button>

            <Button
              type="button"
              variant="outline"
              className="h-10 w-full gap-2 rounded-xl border-destructive/25 text-sm font-medium text-destructive hover:bg-destructive/10 hover:text-destructive"
              disabled={isSigningOut}
              onClick={() => {
                onNavigate("/");
                void signOut();
              }}
            >
              {isSigningOut ? (
                <Spinner aria-hidden="true" />
              ) : (
                <LogOut aria-hidden="true" />
              )}
              {isSigningOut ? "Logging out…" : "Logout"}
            </Button>
          </>
        ) : (
          <>
            <Button
              asChild
              className={cn("h-10 w-full rounded-xl text-sm font-semibold", navbarCtaClass)}
            >
              <Link
                href={authNavigation.register.href}
                onClick={() => onNavigate(authNavigation.register.href)}
              >
                {authNavigation.register.label}
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              className="h-10 w-full rounded-xl border-brand/25 text-sm font-semibold text-brand hover:bg-brand/10 hover:text-brand dark:border-brand-accent/30 dark:text-brand-accent dark:hover:bg-brand-accent/15"
            >
              <Link
                href={authNavigation.login.href}
                onClick={() => onNavigate(authNavigation.login.href)}
              >
                {authNavigation.login.label}
              </Link>
            </Button>
            <p className="text-center text-xs text-muted-foreground">
              Book care in minutes — no phone calls.
            </p>
          </>
        )}

        <Separator />

        <div className="flex items-center justify-between gap-3 px-1">
          <span className="text-xs font-medium text-muted-foreground">
            Appearance
          </span>
          <ThemeToggle />
        </div>
      </div>
    </div>
  );
}
