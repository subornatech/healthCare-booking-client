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
  /** Show the brand tagline beneath the wordmark. */
  showTagline?: boolean;
  /** Responsive visibility overrides for the tagline. */
  taglineClassName?: string;
};

/**
 * CareSync brand mark.
 *
 * One tile carries three connected ideas: a heartbeat trace for continuity of
 * care, a medical cross for clinical trust, and a small node network for
 * connected healthcare. Rendered as a link everywhere so the brand returns to
 * the landing page. Pure SVG — no image request, crisp at every size.
 */
export function Logo({
  className,
  href = "/",
  markOnly = false,
  inverted = false,
  showTagline = false,
  taglineClassName,
}: LogoProps) {
  const content = (
    <span
      className={cn(
        "group/logo inline-flex items-center gap-2.5 font-heading font-semibold tracking-tight",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          "relative flex size-9 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-[#0F766E] via-[#128f85] to-[#14B8A6] text-white shadow-[0_8px_20px_-8px_rgba(8,127,115,0.75)] ring-1 ring-inset ring-white/25 transition-transform duration-300 group-hover/logo:scale-[1.04]",
          inverted && "ring-white/40",
        )}
      >
        <span className="absolute -right-3 -top-4 size-8 rounded-full bg-white/20 blur-md" />
        <svg
          viewBox="0 0 40 40"
          className="relative size-8"
          fill="none"
          aria-hidden="true"
        >
          {/* connected healthcare — linked care nodes */}
          <path
            d="M8.5 13 14.5 8.8l7 2.8"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.8"
          />
          <circle cx="8.5" cy="13" r="1.7" fill="currentColor" opacity="0.95" />
          <circle cx="14.5" cy="8.8" r="1.35" fill="currentColor" opacity="0.8" />
          <circle cx="21.5" cy="11.6" r="1.7" fill="currentColor" opacity="0.95" />

          {/* heartbeat — continuity of care */}
          <path
            d="M3.5 25.5h6l2.8-7.8 4.4 14 3.5-8.8 2.1 2.6h13.7"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* medical cross — clinical trust anchor */}
          <path
            d="M29.6 5.4h3v3h3v3h-3v3h-3v-3h-3v-3h3v-3Z"
            fill="currentColor"
          />
        </svg>
      </span>
      {!markOnly && (
        <span className="flex flex-col">
          <span className="text-lg leading-none tracking-tight">
            {siteConfig.name}
            <span className="sr-only"> home</span>
          </span>
          {showTagline && (
            <span
              className={cn(
                "mt-1 block text-[10px] leading-none font-medium tracking-[0.01em] whitespace-nowrap text-brand dark:text-brand-accent",
                taglineClassName,
              )}
            >
              {siteConfig.tagline}
            </span>
          )}
        </span>
      )}
    </span>
  );

  return (
    <Link
      href={href}
      aria-label={markOnly ? `${siteConfig.name} home` : undefined}
      className="rounded-lg outline-none focus-visible:ring-3 focus-visible:ring-brand-accent/50"
    >
      {content}
    </Link>
  );
}
