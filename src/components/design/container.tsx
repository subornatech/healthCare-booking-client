import { cn } from "cn";

/**
 * Page-level layout primitives.
 *
 * Every screen composes `Container` → `Section` so spacing, gutters and
 * typography stay identical across public, auth and dashboard routes.
 */

type ContainerProps = React.ComponentProps<"div"> & {
  size?: "default" | "narrow" | "wide";
};

export function Container({
  size = "default",
  className,
  ...props
}: ContainerProps) {
  return (
    <div
      className={cn(
        size === "narrow" && "page-container-narrow",
        size === "wide" && "mx-auto w-full max-w-[90rem] px-4 sm:px-6 lg:px-8",
        size === "default" && "page-container",
        className,
      )}
      {...props}
    />
  );
}

type SectionProps = React.ComponentProps<"section"> & {
  /** Tighter vertical rhythm for dashboard sections. */
  compact?: boolean;
};

export function Section({ className, compact = false, ...props }: SectionProps) {
  return (
    <section
      className={cn(
        compact ? "py-8 sm:py-10" : "py-14 sm:py-20 lg:py-24",
        className,
      )}
      {...props}
    />
  );
}
