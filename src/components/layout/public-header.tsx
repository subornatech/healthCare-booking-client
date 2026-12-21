"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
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
import { publicNavigation } from "@/config/navigation";

function NavLink({
  href,
  label,
  onNavigate,
  className,
}: {
  href: string;
  label: string;
  onNavigate?: () => void;
  className?: string;
}) {
  const pathname = usePathname();
  const isActive = pathname === href || pathname.startsWith(`${href}/`);

  return (
    <Link
      href={href}
      onClick={onNavigate}
      aria-current={isActive ? "page" : undefined}
      className={cn(
        "rounded-md px-3 py-2 text-sm font-medium text-muted-foreground outline-none transition-colors hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50",
        isActive && "text-foreground",
        className,
      )}
    >
      {label}
    </Link>
  );
}

/**
 * Sticky public navigation.
 *
 * Server-rendered structure with client-only interactivity for the mobile
 * sheet, theme switch and account menu.
 */
export function PublicHeader() {
  const { isAuthenticated } = useSessionContext();
  const [open, setOpen] = useState(false);

  const links = publicNavigation;

  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/80 backdrop-blur-md supports-[backdrop-filter]:bg-background/60">
      <div className="page-container flex h-16 items-center justify-between gap-4">
        <Logo />

        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {links.map((item) => (
            <NavLink key={item.href} href={item.href} label={item.label} />
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />

          {isAuthenticated ? (
            <>
              <Button asChild variant="ghost" className="hidden sm:inline-flex">
                <Link href="/dashboard">Dashboard</Link>
              </Button>
              <UserMenu />
            </>
          ) : (
            <>
              <Button asChild variant="ghost" className="hidden sm:inline-flex">
                <Link href="/login">Sign in</Link>
              </Button>
              <Button asChild className="hidden sm:inline-flex">
                <Link href="/register">Get started</Link>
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
              <SheetHeader>
                <SheetTitle className="sr-only">Navigation</SheetTitle>
                <Logo />
              </SheetHeader>
              <Separator />
              <nav
                aria-label="Mobile"
                className="flex flex-col gap-1 px-4"
                onClick={() => setOpen(false)}
              >
                {links.map((item) => (
                  <NavLink
                    key={item.href}
                    href={item.href}
                    label={item.label}
                    className="px-2 py-2.5 text-base"
                  />
                ))}
              </nav>
              <div className="mt-auto flex flex-col gap-2 px-4 pb-6">
                {isAuthenticated ? (
                  <Button asChild size="lg">
                    <Link href="/dashboard">Go to dashboard</Link>
                  </Button>
                ) : (
                  <>
                    <Button asChild size="lg">
                      <Link href="/register">Get started</Link>
                    </Button>
                    <Button asChild variant="outline" size="lg">
                      <Link href="/login">Sign in</Link>
                    </Button>
                  </>
                )}
                <p className="flex items-center justify-center gap-1 text-xs text-muted-foreground">
                  <X aria-hidden="true" className="size-3" />
                  Press escape to close
                </p>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
