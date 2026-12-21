import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CalendarX } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/design/page-header";
import { EmptyState } from "@/components/design/states";

export const metadata: Metadata = {
  title: "Schedule",
  description: "Clinic schedule and appointment coordination.",
};

/** Operator schedule route — list UI lands with the appointments module. */
export default function OperatorAppointmentsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        contained={false}
        eyebrow="Operator"
        title="Schedule"
        description="Today's bookings, reschedules and clinician coverage."
      />

      <EmptyState
        icon={CalendarX}
        title="No appointments on the schedule"
        description="Once your clinicians publish availability, incoming bookings appear here for coordination."
        action={
          <Button asChild variant="outline" size="sm">
            <Link href="/dashboard/operator">
              Back to overview
              <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
        }
      />
    </div>
  );
}
