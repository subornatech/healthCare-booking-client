import type { Metadata } from "next";
import Link from "next/link";
import { CalendarDays, Clock, Stethoscope, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { PageHeader } from "@/components/design/page-header";
import { StatCard } from "@/components/design/stat-card";
import { EmptyState } from "@/components/design/states";
import { dashboardRoleDescriptions } from "@/config/navigation";

export const metadata: Metadata = {
  title: "Operator overview",
  description: "Clinic schedules, clinicians and performance in one view.",
};

export default function OperatorDashboardPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        contained={false}
        eyebrow="Operator"
        title="Clinic overview"
        description={dashboardRoleDescriptions.OPERATOR}
        actions={
          <>
            <Button asChild variant="outline">
              <Link href="/settings">
                <Clock aria-hidden="true" />
                Schedule rules
              </Link>
            </Button>
            <Button asChild>
              <Link href="/dashboard/operator/appointments">
                <CalendarDays aria-hidden="true" />
                Today&apos;s schedule
              </Link>
            </Button>
          </>
        }
      />

      <div className="space-y-6">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <StatCard
            label="Appointments today"
            value={0}
            description="Across all clinicians"
            icon={CalendarDays}
          />
          <StatCard
            label="Active clinicians"
            value={0}
            description="Publishing availability"
            icon={Stethoscope}
          />
          <StatCard
            label="Utilization"
            value="—"
            description="Calculated once schedules are live"
            icon={Users}
          />
        </div>

        <Card className="shadow-soft">
          <CardHeader>
            <CardTitle>Schedule activity</CardTitle>
            <CardDescription>
              Bookings, reschedules and cancellations appear here once your
              clinicians publish availability.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <EmptyState
              title="No schedule activity yet"
              description="Add your clinicians and publish their first slots to start receiving bookings."
            />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
