import type { Metadata } from "next";
import Link from "next/link";
import { Activity, ShieldCheck, Users, UserCheck } from "lucide-react";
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
  title: "Admin overview",
  description: "Platform health, verification queue and access management.",
};

export default function AdminDashboardPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        contained={false}
        eyebrow="Administrator"
        title="Platform overview"
        description={dashboardRoleDescriptions.ADMIN}
        actions={
          <Button asChild variant="outline">
            <Link href="/dashboard/admin/users">
              <Users aria-hidden="true" />
              Manage users
            </Link>
          </Button>
        }
      />

      <div className="space-y-6">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard
            label="Total users"
            value={0}
            description="All registered accounts"
            icon={Users}
          />
          <StatCard
            label="Pending verifications"
            value={0}
            description="Awaiting review"
            icon={UserCheck}
          />
          <StatCard
            label="Appointments"
            value={0}
            description="Platform-wide"
            icon={Activity}
          />
          <StatCard
            label="Service status"
            value="OK"
            description="API and auth reachable"
            icon={ShieldCheck}
          />
        </div>

        <Card className="shadow-soft">
          <CardHeader>
            <CardTitle>Verification queue</CardTitle>
            <CardDescription>
              Professional and clinic reviews will surface here.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <EmptyState
              title="Nothing needs review"
              description="New professional sign-ups will wait here until an administrator approves them."
            />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
