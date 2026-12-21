import Link from "next/link";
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
 * A teal-to-emerald tile carrying two symbols in one line-of-work glyph:
 * a heartbeat trace for continuity of care and a medical cross for clinical
 * trust. Rendered as a link everywhere so the brand returns to the landing
 * page. Pure SVG — no image request, crisp at every size, theme-aware.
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
          "relative flex size-9 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-teal-600 via-teal-500 to-emerald-500 text-white shadow-soft ring-1 ring-inset ring-white/20",
          inverted && "ring-white/40",
        )}
      >
        <span className="absolute -right-3 -top-4 size-8 rounded-full bg-white/15 blur-sm" />
        <svg
          viewBox="0 0 36 36"
          className="relative size-7"
          fill="none"
          aria-hidden="true"
        >
          {/* heartbeat — the continuity of care */}
          <path
            d="M3 22h6.2l3.1-8.5 4.7 15 4-9.5 2.4 3h9.6"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* medical cross — the clinical trust anchor */}
          <path
            d="M24.7 4h3.1v3.1H31v3.1h-3.2v3.2h-3.1v-3.2H21.5v-3.1h3.2V4z"
            fill="currentColor"
            opacity="0.95"
          />
        </svg>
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
