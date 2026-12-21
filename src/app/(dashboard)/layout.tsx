import {
  RequireAuth,
  RequireRouteAccess,
} from "@/features/auth/session/guards";
import { DashboardShell } from "@/components/layout/dashboard-shell";

/**
 * Authenticated route group.
 *
 * `RequireAuth` is a navigation guard only; the Express API re-authorizes
 * every data request behind it.
 */
export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <RequireAuth>
      <RequireRouteAccess>
        <DashboardShell>{children}</DashboardShell>
      </RequireRouteAccess>
    </RequireAuth>
  );
}
