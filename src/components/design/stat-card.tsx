import type { LucideIcon } from "lucide-react";
import { TrendingDown, TrendingUp } from "lucide-react";
import { cn } from "cn";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

type StatCardProps = {
  label: string;
  value: string | number;
  description?: string;
  icon?: LucideIcon;
  /** Relative change rendered with a trend arrow, e.g. 12 for +12%. */
  delta?: number;
  deltaLabel?: string;
  /** Tone for the delta indicator. */
  tone?: "default" | "success" | "warning" | "destructive";
  className?: string;
};

const toneClasses = {
  default: "text-muted-foreground",
  success: "text-success",
  warning: "text-warning",
  destructive: "text-destructive",
} as const;

/**
 * Compact metric card for dashboard overviews.
 *
 * The value is intentionally rendered as plain text (no chart) so the card
 * stays accessible to screen readers and print styles.
 */
export function StatCard({
  label,
  value,
  description,
  icon: Icon,
  delta,
  deltaLabel,
  tone = "default",
  className,
}: StatCardProps) {
  const hasDelta = typeof delta === "number";
  const isPositive = hasDelta && delta >= 0;
  const TrendIcon = isPositive ? TrendingUp : TrendingDown;

  return (
    <Card className={cn("gap-3 py-4 shadow-soft", className)}>
      <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0">
        <div className="flex items-center gap-2">
          {Icon && (
            <span className="flex size-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <Icon className="size-4" aria-hidden="true" />
            </span>
          )}
          <CardTitle className="text-sm font-medium text-muted-foreground">
            {label}
          </CardTitle>
        </div>
        {hasDelta && (
          <span
            className={cn(
              "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium",
              isPositive ? "bg-success/10 text-success" : "bg-destructive/10 text-destructive",
            )}
          >
            <TrendIcon className="size-3" aria-hidden="true" />
            {isPositive ? "+" : ""}
            {delta}%
          </span>
        )}
      </CardHeader>
      <CardContent className="space-y-1">
        <p className="font-heading text-2xl font-semibold tracking-tight tabular-nums sm:text-3xl">
          {value}
        </p>
        {(description || deltaLabel) && (
          <p className={cn("text-xs", toneClasses[tone])}>
            {deltaLabel ?? description}
          </p>
        )}
        {description && deltaLabel && (
          <CardDescription className="text-xs">{description}</CardDescription>
        )}
      </CardContent>
    </Card>
  );
}
