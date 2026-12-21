"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Spinner } from "@/components/ui/spinner";
import { useSessionContext } from "@/features/auth/session/session-provider";
import { getRoleHomeRoute } from "@/lib/rbac";

/**
 * `/dashboard` has no content of its own: it resolves to the workspace that
 * matches the signed-in role. Using one entry point keeps deep links and
 * post-login redirects in a single place.
 */
export default function DashboardIndexPage() {
  const router = useRouter();
  const { role, isPending } = useSessionContext();

  useEffect(() => {
    if (isPending) return;
    router.replace(getRoleHomeRoute(role));
  }, [isPending, role, router]);

  return (
    <div
      className="flex min-h-[50vh] flex-col items-center justify-center gap-3 text-muted-foreground"
      role="status"
      aria-live="polite"
    >
      <Spinner className="size-6 text-primary" />
      <p className="text-sm">Opening your workspace…</p>
    </div>
  );
}
