"use client";

import { useSyncExternalStore } from "react";

const emptySubscribe = () => () => {};

/**
 * Whether the component has mounted on the client.
 *
 * Backed by `useSyncExternalStore` so hydration stays deterministic: the
 * server snapshot is `false`, the client snapshot is `true`, and React
 * re-renders once after hydration without an effect-driven setState.
 */
export function useMounted(): boolean {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
}
