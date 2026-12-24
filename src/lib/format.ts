/**
 * Small display formatters shared by public catalogue surfaces.
 * Values come from the API — nothing here fabricates data.
 */

const bdtFormatter = new Intl.NumberFormat("en-BD", {
  maximumFractionDigits: 0,
});

const countFormatter = new Intl.NumberFormat("en-US");

/** Consultation fees are stored as BDT amounts (docs/database-design.md). */
export function formatConsultationFee(amount?: number | null): string {
  if (typeof amount !== "number" || Number.isNaN(amount)) {
    return "Fee not listed";
  }
  return `৳${bdtFormatter.format(amount)}`;
}

export function formatCount(value: number): string {
  return countFormatter.format(value);
}

/** Human-readable review date, or null when the value is missing/invalid. */
export function formatReviewDate(value?: string | null): string | null {
  if (!value) return null;
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return null;
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    year: "numeric",
  }).format(date);
}

/** Two-letter avatar initials from a display name. */
export function getInitials(name?: string | null): string {
  const source = (name ?? "").trim();
  if (!source) return "CS";
  return source
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]!.toUpperCase())
    .join("");
}
