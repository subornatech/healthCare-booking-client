"use client";

import { useQuery } from "@tanstack/react-query";
import {
  Building2,
  CalendarCheck,
  HeartPulse,
  Layers,
  Stethoscope,
  Star,
  type LucideIcon,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Container, Section } from "@/components/design/container";
import { ErrorState } from "@/components/design/states";
import { homeService } from "@/features/home/api/home.service";
import { formatCount } from "@/lib/format";
import { queryKeys } from "@/lib/query/keys";
import type { PublicStatistics } from "@/types/domain";

type Metric = {
  key: keyof PublicStatistics | "rating";
  label: string;
  description: string;
  icon: LucideIcon;
  value: string;
};

function buildMetrics(stats: PublicStatistics): Metric[] {
  const hasReviews = stats.reviewCount > 0;

  return [
    {
      key: "verifiedDoctors",
      label: "Verified doctors",
      description: "Approved specialists on CareSync",
      icon: Stethoscope,
      value: formatCount(stats.verifiedDoctors),
    },
    {
      key: "clinics",
      label: "Verified clinics",
      description: "Approved clinic operators",
      icon: Building2,
      value: formatCount(stats.clinics),
    },
    {
      key: "departments",
      label: "Departments",
      description: "Active areas of care",
      icon: Layers,
      value: formatCount(stats.departments),
    },
    {
      key: "consultations",
      label: "Completed consultations",
      description: "Visits marked completed",
      icon: CalendarCheck,
      value: formatCount(stats.consultations),
    },
    {
      key: "rating",
      label: "Patient rating",
      description: hasReviews
        ? `${stats.satisfactionRate}% rated 4–5 stars · ${formatCount(stats.reviewCount)} review${stats.reviewCount === 1 ? "" : "s"}`
        : "No patient reviews yet",
      icon: Star,
      value: hasReviews ? `${stats.averageRating.toFixed(1)} / 5` : "—",
    },
  ];
}

/**
 * Live trust metrics from `GET /statistics/public`.
 *
 * Every figure is a real database count — nothing is hardcoded or invented.
 */
export function TrustMetrics() {
  const statsQuery = useQuery({
    queryKey: queryKeys.home.statistics(),
    queryFn: () => homeService.publicStatistics(),
  });

  return (
    <Section className="border-t bg-muted/20">
      <Container className="space-y-8">
        <div className="mx-auto max-w-2xl space-y-3 text-center">
          <Badge variant="outline" className="gap-1.5">
            <HeartPulse className="size-3.5" aria-hidden="true" />
            Live platform data
          </Badge>
          <h2 className="font-heading text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
            CareSync at a glance
          </h2>
          <p className="text-muted-foreground">
            Figures are counted live from the platform database and update as
            the network grows.
          </p>
        </div>

        {statsQuery.isPending ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {Array.from({ length: 5 }, (_, index) => (
              <div key={index} className="surface-card space-y-3 p-5">
                <Skeleton className="size-10 rounded-xl" />
                <Skeleton className="h-8 w-20" />
                <Skeleton className="h-3.5 w-28" />
              </div>
            ))}
          </div>
        ) : statsQuery.isError ? (
          <ErrorState
            title="We could not load platform metrics"
            description="The CareSync API did not respond. Please try again."
            onRetry={() => void statsQuery.refetch()}
          />
        ) : (
          <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {buildMetrics(statsQuery.data).map((metric) => (
              <div
                key={metric.key}
                className="surface-card flex flex-col gap-3 p-5"
              >
                <span className="flex size-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#0F766E]/12 to-[#14B8A6]/15 text-[#0F766E] dark:text-[#14B8A6]">
                  <metric.icon className="size-5" aria-hidden="true" />
                </span>
                <dd className="font-heading text-2xl font-semibold tracking-tight tabular-nums">
                  {metric.value}
                </dd>
                <div className="space-y-0.5">
                  <dt className="text-sm font-medium">{metric.label}</dt>
                  <dd className="text-xs leading-relaxed text-muted-foreground">
                    {metric.description}
                  </dd>
                </div>
              </div>
            ))}
          </dl>
        )}
      </Container>
    </Section>
  );
}
