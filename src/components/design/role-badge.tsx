import { ShieldCheck } from "lucide-react";
import { cn } from "cn";
import { Badge } from "@/components/ui/badge";
import { ROLE_LABELS } from "@/lib/rbac";
import type { AppRole } from "@/types/domain";

type RoleBadgeProps = {
  role: AppRole | null | undefined;
  className?: string;
  /** Hide the icon for dense table cells. */
  icon?: boolean;
};

const roleTone: Record<AppRole, string> = {
  USER: "bg-info/10 text-info border-info/25",
  OPERATOR: "bg-care/15 text-care-foreground border-care/30",
  ADMIN: "bg-primary/10 text-primary border-primary/25",
};

/**
 * Visual role chip.
 *
 * Purely presentational: role still comes from the authenticated session and
 * is re-verified by the API on every protected request.
 */
export function RoleBadge({ role, className, icon = true }: RoleBadgeProps) {
  if (!role) return null;

  return (
    <Badge
      variant="outline"
      className={cn("gap-1 font-medium", roleTone[role], className)}
    >
      {icon && <ShieldCheck className="size-3" aria-hidden="true" />}
      {ROLE_LABELS[role]}
    </Badge>
  );
}
