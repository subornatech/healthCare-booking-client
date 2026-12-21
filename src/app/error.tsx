"use client";

import { useEffect } from "react";
import { RefreshCw, TriangleAlert } from "lucide-react";
import { Button } from "@/components/ui/button";

/**
 * Route error boundary.
 *
 * Must be a Client Component. `reset` re-renders the segment, which is the
 * cheapest recovery for transient data failures.
 */
export default function RouteError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("CareSync route error:", error);
  }, [error]);

  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-4 text-center">
      <span className="flex size-12 items-center justify-center rounded-full bg-destructive/10 text-destructive">
        <TriangleAlert className="size-6" aria-hidden="true" />
      </span>
      <div className="space-y-2">
        <h1 className="font-heading text-xl font-semibold tracking-tight">
          Something went wrong on this page
        </h1>
        <p className="mx-auto max-w-md text-sm leading-relaxed text-muted-foreground">
          {error.message || "An unexpected error occurred."}
          {error.digest ? (
            <span className="mt-1 block text-xs text-muted-foreground/80">
              Reference: {error.digest}
            </span>
          ) : null}
        </p>
      </div>
      <Button type="button" onClick={reset}>
        <RefreshCw aria-hidden="true" />
        Try again
      </Button>
    </div>
  );
}
