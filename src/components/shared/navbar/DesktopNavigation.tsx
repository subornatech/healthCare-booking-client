"use client";

import Link from "next/link";
import { cn } from "cn";
import { navigationItems } from "./navbar.config";

type DesktopNavigationProps = {
  activeHref: string | null;
  onNavigate: (href: string) => void;
};

/**
 * Centered desktop navigation with route-aware active states.
 * Icons and labels stay on one line from `lg` upward.
 */
export function DesktopNavigation({
  activeHref,
  onNavigate,
}: DesktopNavigationProps) {
  return (
    <nav
      aria-label="Main"
      className="hidden items-center justify-center gap-0.5 lg:flex"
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
              "group relative inline-flex items-center gap-1.5 rounded-full px-1.5 py-2 text-[13px] font-medium whitespace-nowrap text-muted-foreground outline-none transition-all duration-200 hover:bg-brand/10 hover:text-brand focus-visible:ring-3 focus-visible:ring-brand-accent/40 xl:px-2.5 dark:hover:bg-brand-accent/15 dark:hover:text-brand-accent",
              active &&
                "bg-brand/10 text-brand dark:bg-brand-accent/15 dark:text-brand-accent",
            )}
          >
            <Icon
              aria-hidden="true"
              className={cn(
                "hidden size-4 shrink-0 transition-transform duration-200 group-hover:scale-110 xl:block",
                active
                  ? "text-brand dark:text-brand-accent"
                  : "text-brand/70 dark:text-brand-accent/80",
              )}
            />
            {item.label}
            {active && (
              <span
                aria-hidden="true"
                className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-gradient-to-r from-brand to-brand-accent"
              />
            )}
          </Link>
        );
      })}
    </nav>
  );
}
