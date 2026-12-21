import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, UsersRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/design/page-header";
import { EmptyState } from "@/components/design/states";

export const metadata: Metadata = {
  title: "Users",
  description: "Manage platform accounts and roles.",
};

/** Admin user management route — table arrives with the users module. */
export default function AdminUsersPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        contained={false}
        eyebrow="Administrator"
        title="Users"
        description="Search accounts, review roles and suspend access when required."
      />

      <EmptyState
        icon={UsersRound}
        title="No accounts to manage yet"
        description="Registered users will be listed here with their role, status and verification state."
        action={
          <Button asChild variant="outline" size="sm">
            <Link href="/dashboard/admin">
              Back to overview
              <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
        }
      />
    </div>
  );
}
