import type { Metadata } from "next";
import { PageHeader } from "@/components/design/page-header";
import { SettingsPanel } from "@/features/settings/components/settings-panel";

export const metadata: Metadata = {
  title: "Settings",
  description: "Manage your CareSync profile, appearance and security.",
};

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        contained={false}
        title="Settings"
        description="Your profile, theme preferences and account security."
      />
      <SettingsPanel />
    </div>
  );
}
