"use client";

import { useSyncExternalStore } from "react";

/**
 * Subscribe to a CSS media query.
 *
 * Prefer container queries or pure CSS for layout; use this only for
 * behavior that cannot be expressed in CSS, such as swapping a sheet for a
 * sidebar. Implemented with `useSyncExternalStore` so the value is read
 * outside of effects and never causes a hydration mismatch.
 */
export function useMediaQuery(query: string): boolean {
  function subscribe(onStoreChange: () => void) {
    const mediaQueryList = window.matchMedia(query);
    mediaQueryList.addEventListener("change", onStoreChange);
    return () => mediaQueryList.removeEventListener("change", onStoreChange);
  }

  function getSnapshot() {
    return window.matchMedia(query).matches;
  }

  function getServerSnapshot() {
    return false;
  }

  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
