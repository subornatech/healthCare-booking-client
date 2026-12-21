import { cn } from "cn";
import { Badge } from "@/components/ui/badge";
import { Container } from "@/components/design/container";

type PageHeaderProps = {
  title: string;
  description?: string;
  eyebrow?: string;
  actions?: React.ReactNode;
  /** Optional breadcrumb slot rendered above the title. */
  breadcrumb?: React.ReactNode;
  className?: string;
  /** Remove the default bottom border for flush layouts. */
  flush?: boolean;
  /**
   * Set to false when a parent already provides the page container, so the
   * heading aligns with the surrounding content instead of double-padding.
   */
  contained?: boolean;
};

/**
 * Standard page heading used by every route.
 *
 * Renders as a Server Component by default; only pass it interactive
 * `actions` that are already client components.
 */
export function PageHeader({
  title,
  description,
  eyebrow,
  actions,
  breadcrumb,
  className,
  flush = false,
  contained = true,
}: PageHeaderProps) {
  const inner = (
    <div
      className={cn(
        "flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between",
        !contained && "w-full",
        contained && "py-6 sm:py-8",
        className,
      )}
    >
      <div className="flex min-w-0 flex-col gap-2">
        {breadcrumb}
        {eyebrow && (
          <div>
            <Badge variant="secondary" className="uppercase tracking-wide">
              {eyebrow}
            </Badge>
          </div>
        )}
        <h1 className="font-heading text-2xl font-semibold tracking-tight text-balance sm:text-3xl">
          {title}
        </h1>
        {description && (
          <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            {description}
          </p>
        )}
      </div>
      {actions && (
        <div className="flex shrink-0 flex-wrap items-center gap-2">
          {actions}
        </div>
      )}
    </div>
  );

  return (
    <header className={cn("border-b", flush && "border-b-0")}>
      {contained ? <Container>{inner}</Container> : inner}
    </header>
  );
}
