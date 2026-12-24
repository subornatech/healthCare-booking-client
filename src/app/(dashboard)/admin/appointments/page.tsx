import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CalendarX } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/design/page-header";
import { EmptyState } from "@/components/design/states";

export const metadata: Metadata = {
  title: "Appointments",
  description: "Platform-wide appointment oversight.",
};

/**
 * Admin appointments route (`/admin/appointments`).
 *
 * The platform-wide booking table lands with the appointments module; the
 * empty state keeps the destination useful today.
 */
export default function AdminAppointmentsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        contained={false}
        eyebrow="Administrator"
        title="Appointments"
        description="Audit platform-wide bookings, payment status and visit outcomes."
      />

      <EmptyState
        icon={CalendarX}
        title="No appointments to review yet"
        description="Bookings across every clinic will appear here with their status and payment reference."
        action={
          <Button asChild variant="outline" size="sm">
            <Link href="/admin/dashboard">
              Back to overview
              <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
        }
      />
    </div>
  );
}
