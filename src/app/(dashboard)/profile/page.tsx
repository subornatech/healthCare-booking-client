import type { Metadata } from "next";
import { PageHeader } from "@/components/design/page-header";
import { ProfileForm } from "@/features/profile/components/profile-form";

export const metadata: Metadata = {
  title: "My profile",
  description: "Update your personal details, bio and profile photo.",
};

export default function ProfilePage() {
  return (
    <div className="space-y-6">
      <PageHeader
        contained={false}
        eyebrow="Account"
        title="My profile"
        description="Update your personal details, bio and profile photo."
      />
      <ProfileForm />
    </div>
  );
}
