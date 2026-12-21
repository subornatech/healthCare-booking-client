import Link from "next/link";
import { HeartPulse } from "lucide-react";
import { cn } from "cn";
import { siteConfig } from "@/config/site";

type LogoProps = {
  className?: string;
  href?: string;
  /** Hide the wordmark and render only the mark (sidebars, tight spaces). */
  markOnly?: boolean;
  /** Invert colors for dark image backgrounds. */
  inverted?: boolean;
};

/**
 * CareSync brand mark.
 *
 * A gradient tile with a pulse glyph; renders as a link everywhere so the
 * brand always returns to the landing page.
 */
export function Logo({
  className,
  href = "/",
  markOnly = false,
  inverted = false,
}: LogoProps) {
  const content = (
    <span
      className={cn(
        "inline-flex items-center gap-2.5 font-heading font-semibold tracking-tight",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          "flex size-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary via-primary/90 to-care text-primary-foreground shadow-soft",
          inverted && "ring-1 ring-white/20",
        )}
      >
        <HeartPulse className="size-5" strokeWidth={2.25} />
      </span>
      {!markOnly && (
        <span className="text-lg leading-none">
          {siteConfig.name}
          <span className="sr-only"> home</span>
        </span>
      )}
    </span>
  );

  return (
    <Link
      href={href}
      aria-label={markOnly ? `${siteConfig.name} home` : undefined}
      className="rounded-lg outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
    >
      {content}
    </Link>
  );
}
