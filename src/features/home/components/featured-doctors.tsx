"use client";

import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { ArrowRight, Stethoscope } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Container, Section } from "@/components/design/container";
import { LoadingCards } from "@/components/design/loading-states";
import { EmptyState, ErrorState } from "@/components/design/states";
import { DoctorCard } from "@/features/doctors/components/doctor-card";
import { doctorsService } from "@/features/doctors/api/doctors.service";
import { departmentsService } from "@/features/doctors/api/departments.service";
import { queryKeys } from "@/lib/query/keys";

/**
 * Featured verified doctors from `GET /operators/featured`.
 * Shows skeleton, error + retry and an honest empty state.
 */
export function FeaturedDoctors() {
  const doctorsQuery = useQuery({
    queryKey: queryKeys.home.featuredDoctors(),
    queryFn: () => doctorsService.featured(),
  });

  const departmentsQuery = useQuery({
    queryKey: queryKeys.departments.all(),
    queryFn: () => departmentsService.list(),
  });

  const departmentNames = new Map(
    (departmentsQuery.data ?? []).map((department) => [
      department._id,
      department.name,
    ]),
  );

  return (
    <Section id="specialists" className="scroll-mt-24">
      <Container className="space-y-10">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl space-y-3">
            <Badge variant="outline">Featured doctors</Badge>
            <h2 className="font-heading text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
              Verified specialists, ready to help
            </h2>
            <p className="text-muted-foreground">
              Top-rated verified doctors on CareSync. Every profile is reviewed
              before it appears here.
            </p>
          </div>
          <Button asChild variant="outline" className="w-fit">
            <Link href="/doctors">
              View all doctors
              <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
        </div>

        {doctorsQuery.isPending ? (
          <LoadingCards count={3} />
        ) : doctorsQuery.isError ? (
          <ErrorState
            title="We could not load featured doctors"
            description="The CareSync API did not respond. Please try again in a moment."
            onRetry={() => void doctorsQuery.refetch()}
          />
        ) : doctorsQuery.data.length === 0 ? (
          <EmptyState
            icon={Stethoscope}
            title="No verified doctors to feature yet"
            description="Verified doctor profiles will appear here as soon as they are approved."
            action={
              <Button asChild variant="outline" size="sm">
                <Link href="/doctors">
                  Browse the directory
                  <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
            }
          />
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {doctorsQuery.data.map((doctor) => (
              <DoctorCard
                key={doctor._id}
                doctor={doctor}
                departmentName={
                  typeof doctor.department === "string"
                    ? departmentNames.get(doctor.department)
                    : undefined
                }
              />
            ))}
          </div>
        )}
      </Container>
    </Section>
  );
}
