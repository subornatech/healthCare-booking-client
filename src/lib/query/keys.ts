/**
 * Centralized TanStack Query keys.
 *
 * Every key is built through these factories so cache invalidation stays
 * predictable as features grow. Key prefixes map to backend resources.
 */
type QueryKeyPart = string | number | boolean | null | undefined | object;

const rootKey = (resource: string, ...parts: unknown[]) =>
  [resource, ...parts] as const;

export const queryKeys = {
  auth: {
    session: () => rootKey("auth", "session"),
    account: () => rootKey("auth", "account"),
  },
  doctors: {
    all: () => rootKey("doctors"),
    search: (filters: Record<string, QueryKeyPart>) =>
      rootKey("doctors", "search", filters),
    detail: (id: string) => rootKey("doctors", "detail", id),
    bySlug: (slug: string) => rootKey("doctors", "slug", slug),
  },
  clinics: {
    all: () => rootKey("clinics"),
    search: (filters: Record<string, QueryKeyPart>) =>
      rootKey("clinics", "search", filters),
    detail: (id: string) => rootKey("clinics", "detail", id),
    bySlug: (slug: string) => rootKey("clinics", "slug", slug),
  },
  departments: {
    all: () => rootKey("departments", "all"),
  },
  home: {
    featuredDoctors: () => rootKey("home", "featured-doctors"),
    featuredReviews: () => rootKey("home", "featured-reviews"),
    statistics: () => rootKey("home", "statistics"),
  },
  profile: {
    me: () => rootKey("profile", "me"),
  },
  appointments: {
    mine: (filters: Record<string, QueryKeyPart> = {}) =>
      rootKey("appointments", "mine", filters),
    detail: (id: string) => rootKey("appointments", "detail", id),
    availability: (doctorId: string, date: string) =>
      rootKey("appointments", "availability", doctorId, date),
    byOperator: (filters: Record<string, QueryKeyPart> = {}) =>
      rootKey("appointments", "operator", filters),
  },
  payments: {
    byAppointment: (appointmentId: string) =>
      rootKey("payments", "appointment", appointmentId),
  },
  conversations: {
    all: () => rootKey("conversations"),
    detail: (id: string) => rootKey("conversations", "detail", id),
  },
  admin: {
    stats: () => rootKey("admin", "stats"),
    users: (filters: Record<string, QueryKeyPart> = {}) =>
      rootKey("admin", "users", filters),
    doctorVerifications: (filters: Record<string, QueryKeyPart> = {}) =>
      rootKey("admin", "doctor-verifications", filters),
  },
} as const;
