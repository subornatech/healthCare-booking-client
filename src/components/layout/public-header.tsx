"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Sparkles } from "lucide-react";
import { useState } from "react";
import { cn } from "cn";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";
import { Logo } from "@/components/design/logo";
import { ThemeToggle } from "@/components/design/theme-toggle";
import { UserMenu } from "@/components/design/user-menu";
import { useSessionContext } from "@/features/auth/session/session-provider";
import { mainNavigation, type NavItem } from "@/config/navigation";

/** Shared teal → emerald call-to-action treatment. */
const primaryCta =
  "bg-gradient-to-r from-teal-600 to-emerald-500 text-white shadow-soft hover:from-teal-700 hover:to-emerald-600 hover:shadow-lifted";

function NavLink({
  item,
  active,
  onNavigate,
  className,
}: {
  item: NavItem;
  active: boolean;
  onNavigate?: () => void;
  className?: string;
}) {
  const Icon = item.icon;

  return (
    <Link
      href={item.href}
      onClick={onNavigate}
      aria-current={active ? "page" : undefined}
      className={cn(
        "group relative inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-2 text-[13px] font-medium text-muted-foreground outline-none transition-colors hover:bg-teal-50 hover:text-teal-800 focus-visible:ring-3 focus-visible:ring-teal-500/40 dark:hover:bg-teal-950/40 dark:hover:text-teal-200 xl:gap-2 xl:px-3 xl:text-sm",
        active && "bg-teal-50 text-teal-800 dark:bg-teal-950/40 dark:text-teal-200",
        className,
      )}
    >
      <Icon className="size-4 shrink-0" aria-hidden="true" />
      {item.label}
      {active && (
        <span
          aria-hidden="true"
          className="absolute inset-x-3 -bottom-px h-0.5 rounded-full bg-gradient-to-r from-teal-500 to-emerald-400"
        />
      )}
    </Link>
  );
}

/**
 * CareSync public navigation.
 *
 * A sticky, blurred SaaS header: brand on the left, five primary destinations
 * in the middle, theme switch and either auth CTAs or the account menu on the
 * right. Session state comes from the existing Better Auth provider — this
 * component holds no auth logic of its own.
 */
export function PublicHeader() {
  const { isAuthenticated } = useSessionContext();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // Only real routes get an active marker. In-page anchors are navigation
  // aids, not separate pages, so tracking window.location.hash here would
  // leave a stale "active" link after history restoration or a redirect.
  const isActive = (href: string) =>
    !href.includes("#") && pathname === href.split("#")[0];

  return (
    <header className="sticky top-0 z-40 w-full border-b border-teal-900/5 bg-background/85 backdrop-blur-xl supports-[backdrop-filter]:bg-background/70 dark:border-white/10">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-teal-500/40 to-transparent"
      />
      <div className="page-container flex h-[4.5rem] items-center justify-between gap-4">
        <Logo />

        <nav aria-label="Main" className="hidden items-center gap-0 lg:flex xl:gap-0.5">
          {mainNavigation.map((item) => (
            <NavLink key={item.href} item={item} active={isActive(item.href)} />
          ))}
        </nav>

        <div className="flex items-center gap-1.5">
          <span className="hidden items-center gap-1.5 rounded-full border border-emerald-500/20 bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700 dark:border-emerald-400/20 dark:bg-emerald-950/30 dark:text-emerald-300 2xl:inline-flex">
            <Sparkles className="size-3" aria-hidden="true" />
            Care, coordinated
          </span>
          <ThemeToggle />

          {isAuthenticated ? (
            <UserMenu />
          ) : (
            <>
              <Button
                asChild
                variant="ghost"
                className="hidden text-teal-800 hover:bg-teal-50 hover:text-teal-900 dark:text-teal-200 dark:hover:bg-teal-950/40 sm:inline-flex"
              >
                <Link href="/login">Login</Link>
              </Button>
              <Button
                asChild
                className={cn("hidden sm:inline-flex", primaryCta)}
              >
                <Link href="/register">Register</Link>
              </Button>
            </>
          )}

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                className="lg:hidden"
                aria-label="Open navigation menu"
              >
                <Menu aria-hidden="true" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-80">
              <SheetHeader className="text-left">
                <SheetTitle className="sr-only">Navigation</SheetTitle>
                <Logo />
              </SheetHeader>
              <Separator />
              <nav
                aria-label="Mobile"
                className="flex flex-col gap-1 px-4"
                onClick={() => setOpen(false)}
              >
                {mainNavigation.map((item) => (
                  <NavLink
                    key={item.href}
                    item={item}
                    active={isActive(item.href)}
                    className="justify-start px-2 py-2.5 text-base"
                  />
                ))}
              </nav>

              <div className="mt-auto space-y-3 px-4 pb-6">
                <Separator />
                {isAuthenticated ? (
                  <>
                    <UserMenu />
                    <Button asChild size="lg" className={cn("w-full", primaryCta)}>
                      <Link href="/dashboard" onClick={() => setOpen(false)}>
                        Go to dashboard
                      </Link>
                    </Button>
                  </>
                ) : (
                  <>
                    <Button asChild size="lg" className={cn("w-full", primaryCta)}>
                      <Link href="/register" onClick={() => setOpen(false)}>
                        Register
                      </Link>
                    </Button>
                    <Button asChild variant="outline" size="lg" className="w-full">
                      <Link href="/login" onClick={() => setOpen(false)}>
                        Login
                      </Link>
                    </Button>
                  </>
                )}
                <p className="text-center text-xs text-muted-foreground">
                  {isAuthenticated
                    ? "Your workspace is one tap away."
                    : "Book care in minutes — no phone calls."}
                </p>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
