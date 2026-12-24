import type { Metadata } from "next";
import { Suspense } from "react";
import { Container, Section } from "@/components/design/container";
import { PageHeader } from "@/components/design/page-header";
import { LoadingCards } from "@/components/design/loading-states";
import { DoctorsDirectory } from "@/features/doctors/components/doctors-directory";

export const metadata: Metadata = {
  title: "Find doctors",
  description:
    "Search verified CareSync doctors by name, specialty, department, city and consultation fee.",
};

export default function DoctorsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Specialists"
        title="Find a verified doctor"
        description="Search the CareSync catalogue by name, specialty, department, city or consultation fee. Only verified doctors are listed."
        flush
      />

      <Section compact>
        <Container>
          <Suspense fallback={<LoadingCards count={6} />}>
            <DoctorsDirectory />
          </Suspense>
        </Container>
      </Section>
    </>
  );
}
