"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { LogOut, Settings, ShieldCheck, UserRound } from "lucide-react";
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
import { useToast } from "@/hooks/use-toast";
import { useSessionContext } from "@/features/auth/session/session-provider";
import { authService } from "@/features/auth/api/auth.service";
import { getQueryClient } from "@/lib/query/client";
import { getRoleHomeRoute } from "@/lib/rbac";

function initials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]!.toUpperCase())
    .join("");
}

/**
 * Authenticated account menu used in public and dashboard headers.
 *
 * Sign-out clears the query cache before redirecting so no private data from
 * the previous session can render for the next user.
 */
export function UserMenu({ className }: { className?: string }) {
  const router = useRouter();
  const toast = useToast();
  const { user, role, isPending, refetch } = useSessionContext();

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

  async function handleSignOut() {
    try {
      await authService.signOut();
      getQueryClient().clear();
      await refetch({ query: { disableCookieCache: true } });
      toast.success("You have been signed out.");
      router.replace("/login");
      router.refresh();
    } catch (error) {
      toast.error(error);
    }
  }

  const displayName = user.name || user.email || "Account";

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          type="button"
          variant="ghost"
          className={className}
          aria-label="Open account menu"
        >
          <Avatar className="size-7">
            <AvatarImage src={user.image ?? undefined} alt="" />
            <AvatarFallback className="bg-primary/10 text-xs text-primary">
              {initials(displayName)}
            </AvatarFallback>
          </Avatar>
          <span className="hidden max-w-28 truncate text-sm md:inline">
            {displayName}
          </span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-64">
        <DropdownMenuLabel className="space-y-1.5">
          <p className="truncate text-sm font-medium">{displayName}</p>
          <p className="truncate text-xs font-normal text-muted-foreground">
            {user.email}
          </p>
          {role && <RoleBadge role={role} className="mt-1" />}
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem asChild>
          <Link href={getRoleHomeRoute(role)}>
            <UserRound aria-hidden="true" />
            Dashboard
          </Link>
        </DropdownMenuItem>
        <DropdownMenuItem asChild>
          <Link href="/settings">
            <Settings aria-hidden="true" />
            Settings
          </Link>
        </DropdownMenuItem>
        {role === "ADMIN" && (
          <DropdownMenuItem asChild>
            <Link href="/dashboard/admin">
              <ShieldCheck aria-hidden="true" />
              Admin console
            </Link>
          </DropdownMenuItem>
        )}
        <DropdownMenuSeparator />
        <DropdownMenuItem
          variant="destructive"
          onSelect={(event) => {
            event.preventDefault();
            void handleSignOut();
          }}
        >
          <LogOut aria-hidden="true" />
          Sign out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
