import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CalendarX } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/design/page-header";
import { EmptyState } from "@/components/design/states";

export const metadata: Metadata = {
  title: "Appointments",
  description: "Your upcoming and past appointments.",
};

/**
 * Appointments list route.
 *
 * The listing UI will render from the `appointments` query key once the
 * backend endpoint ships; the empty state keeps the route useful today.
 */
export default function PatientAppointmentsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        contained={false}
        eyebrow="Patient"
        title="Appointments"
        description="Upcoming visits, past appointments and their video links."
      />

      <EmptyState
        icon={CalendarX}
        title="Your appointment list is empty"
        description="Book a specialist to populate this timeline. Past visits will stay here for reference."
        action={
          <Button asChild variant="outline" size="sm">
            <Link href="/">
              Browse specialists
              <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
        }
      />
    </div>
  );
}
