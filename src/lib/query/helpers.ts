import type { QueryClient } from "@tanstack/react-query";

/** Invalidate an exact query key and all keys nested beneath it. */
export async function invalidateQueries(
  queryClient: QueryClient,
  queryKey: readonly unknown[],
) {
  await queryClient.invalidateQueries({ queryKey });
}

/**
 * Remove cached entries for a key prefix without refetching active queries.
 * Useful after sign-out so no stale private data can leak into a new session.
 */
export async function removeCachedQueries(
  queryClient: QueryClient,
  queryKey: readonly unknown[],
) {
  await queryClient.removeQueries({ queryKey });
}

/** Merge list filters with pagination defaults used across list features. */
export function withListDefaults<T extends object>(
  filters: T,
  defaults: { page?: number; limit?: number } = { page: 1, limit: 10 },
) {
  return {
    page: defaults.page ?? 1,
    limit: defaults.limit ?? 10,
    ...filters,
  };
}
