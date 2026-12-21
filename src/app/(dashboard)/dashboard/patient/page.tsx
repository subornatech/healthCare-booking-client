import type { Metadata } from "next";
import Link from "next/link";
import { CalendarCheck, CalendarDays, HeartPulse, Settings } from "lucide-react";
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
  title: "Patient overview",
  description: "Your appointments, visits and care timeline at a glance.",
};

export default function PatientDashboardPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        contained={false}
        eyebrow="Patient"
        title="Your care, at a glance"
        description={dashboardRoleDescriptions.USER}
        actions={
          <>
            <Button asChild variant="outline">
              <Link href="/settings">
                <Settings aria-hidden="true" />
                Profile
              </Link>
            </Button>
            <Button asChild>
              <Link href="/">
                <HeartPulse aria-hidden="true" />
                Find a specialist
              </Link>
            </Button>
          </>
        }
      />

      <div className="space-y-6">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <StatCard
            label="Upcoming visits"
            value={0}
            description="Nothing scheduled yet"
            icon={CalendarDays}
          />
          <StatCard
            label="Completed visits"
            value={0}
            description="Your visit history builds over time"
            icon={CalendarCheck}
          />
          <StatCard
            label="Care team"
            value={0}
            description="Specialists you have seen"
            icon={HeartPulse}
          />
        </div>

        <Card className="shadow-soft">
          <CardHeader>
            <CardTitle>Upcoming appointments</CardTitle>
            <CardDescription>
              Visits, video links and reminders appear here.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <EmptyState
              title="No appointments yet"
              description="When you book a visit it will show up here with its join link and reminder schedule."
            />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
