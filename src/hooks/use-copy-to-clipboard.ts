"use client";

import { useCallback, useState } from "react";

/** Copy text to the clipboard with a short-lived success flag. */
export function useCopyToClipboard(resetAfterMs = 2_000) {
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const copy = useCallback(
    async (text: string) => {
      setError(null);

      try {
        await navigator.clipboard.writeText(text);
        setCopied(true);
        window.setTimeout(() => setCopied(false), resetAfterMs);
        return true;
      } catch (cause) {
        setError(cause instanceof Error ? cause : new Error("Copy failed."));
        return false;
      }
    },
    [resetAfterMs],
  );

  return { copy, copied, error };
}
