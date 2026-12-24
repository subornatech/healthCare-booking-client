"use client";

import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import {
  ArrowUpRight,
  Baby,
  Bone,
  Brain,
  HeartPulse,
  Sparkles,
  Stethoscope,
  type LucideIcon,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Container, Section } from "@/components/design/container";
import { ErrorState } from "@/components/design/states";
import { departmentsService } from "@/features/doctors/api/departments.service";
import { queryKeys } from "@/lib/query/keys";

type FeaturedDepartment = {
  name: string;
  description: string;
  icon: LucideIcon;
};

/** The six departments highlighted on the homepage. */
const FEATURED_DEPARTMENTS: FeaturedDepartment[] = [
  {
    name: "Cardiology",
    description: "Heart health, blood pressure and cardiac consultations.",
    icon: HeartPulse,
  },
  {
    name: "Neurology",
    description: "Brain, nerve and headache specialists.",
    icon: Brain,
  },
  {
    name: "Pediatrics",
    description: "Child health, growth and preventive care.",
    icon: Baby,
  },
  {
    name: "Dermatology",
    description: "Skin, hair and allergy consultations.",
    icon: Sparkles,
  },
  {
    name: "Orthopedics",
    description: "Bones, joints, spine and rehabilitation.",
    icon: Bone,
  },
  {
    name: "General Medicine",
    description: "Everyday illness, check-ups and referrals.",
    icon: Stethoscope,
  },
];

/**
 * Six department cards backed by `GET /departments`.
 *
 * Doctor counts are live verified-doctor counts from the API. When a
 * department is not yet configured in the database the card still links to a
 * text search so the user is never blocked.
 */
export function DepartmentsSection() {
  const departmentsQuery = useQuery({
    queryKey: queryKeys.departments.all(),
    queryFn: () => departmentsService.list(),
  });

  const departments = departmentsQuery.data ?? [];

  function findDepartment(name: string) {
    return departments.find(
      (department) => department.name.trim().toLowerCase() === name.toLowerCase(),
    );
  }

  return (
    <Section id="clinics" className="scroll-mt-24 border-t bg-muted/20">
      <Container className="space-y-10">
        <div className="mx-auto max-w-2xl space-y-3 text-center">
          <Badge variant="outline">Departments</Badge>
          <h2 className="font-heading text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
            Explore care by department
          </h2>
          <p className="text-muted-foreground">
            Find a verified specialist in the area of care you need.
          </p>
        </div>

        {departmentsQuery.isError ? (
          <ErrorState
            title="We could not load departments"
            description="The CareSync API did not respond. Please try again."
            onRetry={() => void departmentsQuery.refetch()}
          />
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURED_DEPARTMENTS.map((item) => {
              const matched = findDepartment(item.name);
              const doctorCount = matched?.doctorCount ?? 0;
              const href = matched
                ? `/doctors?department=${encodeURIComponent(matched._id)}`
                : `/doctors?search=${encodeURIComponent(item.name)}`;

              return (
                <Link
                  key={item.name}
                  href={href}
                  className="surface-card card-hover group flex flex-col gap-3 p-5 outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className="flex size-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#0F766E]/12 to-[#14B8A6]/15 text-[#0F766E] dark:text-[#14B8A6]">
                      <item.icon className="size-5" aria-hidden="true" />
                    </span>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="size-4 text-muted-foreground transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#0F766E] dark:group-hover:text-[#14B8A6]"
                    />
                  </div>
                  <div className="space-y-1">
                    <h3 className="font-heading text-base font-semibold">
                      {item.name}
                    </h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {item.description}
                    </p>
                  </div>
                  <div className="mt-auto pt-1 text-xs font-medium text-[#0F766E] dark:text-[#14B8A6]">
                    {departmentsQuery.isPending ? (
                      <Skeleton className="h-3.5 w-24" />
                    ) : doctorCount > 0 ? (
                      `${doctorCount} verified doctor${doctorCount === 1 ? "" : "s"}`
                    ) : (
                      "Doctors joining soon"
                    )}
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </Container>
    </Section>
  );
}
