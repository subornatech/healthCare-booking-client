"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import { useEffect, useState } from "react";
import { cn } from "cn";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Skeleton } from "@/components/ui/skeleton";
import { ThemeToggle } from "@/components/design/theme-toggle";
import { useSessionContext } from "@/features/auth/session/session-provider";
import { DesktopNavigation } from "./DesktopNavigation";
import { MobileNavigation } from "./MobileNavigation";
import { NavbarLogo } from "./NavbarLogo";
import { UserMenu } from "./UserMenu";
import {
  authNavigation,
  getActiveNavHref,
  navbarCtaClass,
} from "./navbar.config";

/**
 * CareSync premium public navbar.
 *
 * Desktop: brand on the left, five links centered, auth controls on the right.
 * Mobile: brand + hamburger, with links and auth options inside a Sheet.
 *
 * Session state comes from the existing Better Auth provider. This component
 * holds no auth logic of its own and never hardcodes a user or role.
 */
export function Navbar() {
  const { isAuthenticated, isPending } = useSessionContext();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [hash, setHash] = useState("");

  // Keep the active landing-section marker in sync with browser history.
  // Runs after hydration, so server and client initial markup match.
  useEffect(() => {
    const syncHash = () => setHash(window.location.hash);
    syncHash();
    window.addEventListener("hashchange", syncHash);
    window.addEventListener("popstate", syncHash);
    return () => {
      window.removeEventListener("hashchange", syncHash);
      window.removeEventListener("popstate", syncHash);
    };
  }, [pathname]);

  const handleNavigate = (href: string) => {
    if (pathname === "/") {
      setHash(href.includes("#") ? `#${href.split("#")[1]}` : "");
    }
    setOpen(false);
  };

  const activeHref = getActiveNavHref(pathname, hash);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-brand/10 bg-background/85 text-foreground backdrop-blur-xl supports-[backdrop-filter]:bg-background/75 dark:border-white/10">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-brand-accent/50 to-transparent"
      />
      <div className="page-container grid h-[4.5rem] grid-cols-[auto_1fr_auto] items-center gap-2 xl:gap-3">
        <div className="justify-self-start">
          <NavbarLogo />
        </div>

        <DesktopNavigation activeHref={activeHref} onNavigate={handleNavigate} />

        <div className="flex items-center justify-self-end gap-1.5">
          <ThemeToggle className="hidden text-foreground/70 hover:bg-brand/10 hover:text-brand dark:text-foreground/80 dark:hover:bg-brand-accent/15 dark:hover:text-brand-accent lg:inline-flex" />

          {isPending ? (
            <NavbarAuthFallback />
          ) : isAuthenticated ? (
            <UserMenu />
          ) : (
            <>
              <Button
                asChild
                variant="ghost"
                className="hidden h-9 rounded-full px-4 text-sm font-medium text-foreground/80 hover:bg-brand/10 hover:text-brand dark:hover:bg-brand-accent/15 dark:hover:text-brand-accent lg:inline-flex"
              >
                <Link href={authNavigation.login.href}>
                  {authNavigation.login.label}
                </Link>
              </Button>
              <Button
                asChild
                className={cn(
                  "hidden h-9 rounded-full px-5 text-sm font-semibold lg:inline-flex",
                  navbarCtaClass,
                )}
              >
                <Link href={authNavigation.register.href}>
                  {authNavigation.register.label}
                </Link>
              </Button>
            </>
          )}

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="size-9 rounded-full text-foreground/80 hover:bg-brand/10 hover:text-brand dark:hover:bg-brand-accent/15 dark:hover:text-brand-accent lg:hidden"
                aria-label="Open navigation menu"
              >
                <Menu className="size-5" aria-hidden="true" />
              </Button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="w-[min(22rem,calc(100vw-1.5rem))] gap-0 p-0 sm:max-w-sm"
            >
              <SheetHeader className="border-b border-border/70 px-4 py-4 text-left">
                <SheetTitle className="sr-only">Navigation</SheetTitle>
                <NavbarLogo />
              </SheetHeader>
              <MobileNavigation
                activeHref={activeHref}
                onNavigate={handleNavigate}
              />
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}

/** Prevents the signed-out CTAs from flashing before the session resolves. */
function NavbarAuthFallback() {
  return (
    <span
      role="status"
      aria-label="Checking your session"
      className="inline-flex items-center gap-2"
    >
      <Skeleton className="hidden h-9 w-16 rounded-full lg:block" />
      <Skeleton className="hidden h-9 w-24 rounded-full lg:block" />
      <Skeleton className="size-8 rounded-full" />
    </span>
  );
}
