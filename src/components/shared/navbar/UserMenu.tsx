"use client";

import Link from "next/link";
import { ChevronDown, LogOut } from "lucide-react";
import { cn } from "cn";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Spinner } from "@/components/ui/spinner";
import { RoleBadge } from "@/components/design/role-badge";
import { useSessionContext } from "@/features/auth/session/session-provider";
import { useSignOut } from "@/features/auth/session/use-sign-out";
import {
  getInitials,
  profileSettingsItem,
  roleMenuDestinations,
} from "./navbar.config";

const menuItemClass =
  "cursor-pointer gap-2 rounded-lg px-2 py-2 focus:bg-brand/10 focus:text-brand dark:focus:bg-brand-accent/15 dark:focus:text-brand-accent";

/**
 * Authenticated account menu used in the public navbar and dashboard top bar.
 *
 * Shows the Better Auth avatar, name and session role, and maps the role to
 * its dashboard / workspace destinations. Logout delegates to `useSignOut`,
 * which clears the session and redirects to the homepage.
 */
export function UserMenu({ className }: { className?: string }) {
  const { user, role, isPending } = useSessionContext();
  const { signOut, isSigningOut } = useSignOut();

  if (isPending) {
    return (
      <span
        className={className}
        role="status"
        aria-label="Checking your session"
      >
        <Spinner className="text-muted-foreground" />
      </span>
    );
  }

  if (!user) return null;

  const displayName = user.name || user.email || "Account";
  const destinations = role ? roleMenuDestinations[role] : null;
  const SettingsIcon = profileSettingsItem.icon;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          type="button"
          variant="ghost"
          aria-label="Open account menu"
          className={cn(
            "group h-9 gap-2 rounded-full border border-transparent px-1.5 pr-2 transition-all duration-200 hover:border-brand/15 hover:bg-brand/10 focus-visible:ring-brand-accent/40 data-[state=open]:border-brand/20 data-[state=open]:bg-brand/10 dark:hover:bg-brand-accent/15 sm:pr-2.5",
            className,
          )}
        >
          <Avatar className="size-7 ring-2 ring-brand-accent/25 transition-shadow duration-200 group-hover:ring-brand-accent/50">
            <AvatarImage src={user.image ?? undefined} alt="" />
            <AvatarFallback className="bg-gradient-to-br from-brand to-brand-accent text-[11px] font-semibold text-white">
              {getInitials(displayName)}
            </AvatarFallback>
          </Avatar>
          <span className="hidden max-w-16 truncate text-sm font-medium text-foreground md:inline xl:max-w-24">
            {displayName}
          </span>
          {role && (
            <RoleBadge
              role={role}
              icon={false}
              className="hidden px-1.5 py-0 text-[11px] lg:inline-flex"
            />
          )}
          <ChevronDown
            aria-hidden="true"
            className="hidden size-3.5 text-muted-foreground transition-transform duration-200 group-data-[state=open]:rotate-180 sm:block"
          />
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent
        align="end"
        sideOffset={8}
        className="w-64 rounded-xl p-1.5 shadow-lifted ring-1 ring-foreground/10"
      >
        <DropdownMenuLabel className="space-y-1.5 px-2 py-2">
          <p className="truncate text-sm font-semibold">{displayName}</p>
          <p className="truncate text-xs font-normal text-muted-foreground">
            {user.email}
          </p>
          {role && <RoleBadge role={role} className="mt-1" />}
        </DropdownMenuLabel>

        <DropdownMenuSeparator />

        {destinations && (
          <>
            <DropdownMenuItem asChild className={menuItemClass}>
              <Link href={destinations.dashboard.href}>
                <destinations.dashboard.icon aria-hidden="true" />
                {destinations.dashboard.label}
              </Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild className={menuItemClass}>
              <Link href={destinations.workspace.href}>
                <destinations.workspace.icon aria-hidden="true" />
                {destinations.workspace.label}
              </Link>
            </DropdownMenuItem>
          </>
        )}

        <DropdownMenuItem asChild className={menuItemClass}>
          <Link href={profileSettingsItem.href}>
            <SettingsIcon aria-hidden="true" />
            {profileSettingsItem.label}
          </Link>
        </DropdownMenuItem>

        <DropdownMenuSeparator />

        <DropdownMenuItem
          variant="destructive"
          disabled={isSigningOut}
          onSelect={(event) => {
            event.preventDefault();
            void signOut();
          }}
          className="cursor-pointer gap-2 rounded-lg px-2 py-2"
        >
          {isSigningOut ? (
            <Spinner aria-hidden="true" />
          ) : (
            <LogOut aria-hidden="true" />
          )}
          {isSigningOut ? "Logging out…" : "Logout"}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
