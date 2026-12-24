"use client";

import { useQuery } from "@tanstack/react-query";
import { Building2, MapPin, ShieldCheck } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { LoadingCards } from "@/components/design/loading-states";
import { EmptyState, ErrorState } from "@/components/design/states";
import { doctorsService } from "@/features/doctors/api/doctors.service";
import { queryKeys } from "@/lib/query/keys";

/**
 * Verified clinic operators from the live API.
 *
 * We only show clinics that have passed admin verification — no invented
 * partner names or logos.
 */
export function PartnerCentres() {
  const clinicsQuery = useQuery({
    queryKey: queryKeys.clinics.all(),
    queryFn: () => doctorsService.listVerifiedClinics(6),
  });

  if (clinicsQuery.isPending) {
    return <LoadingCards count={3} />;
  }

  if (clinicsQuery.isError) {
    return (
      <ErrorState
        title="We could not load partner centres"
        description="The CareSync API did not respond. Please try again."
        onRetry={() => void clinicsQuery.refetch()}
      />
    );
  }

  if (clinicsQuery.data.length === 0) {
    return (
      <EmptyState
        icon={Building2}
        title="No verified partner medical centres yet"
        description="Verified clinic profiles will be listed here from live CareSync data. We do not display unverified or illustrative partners."
      />
    );
  }

  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {clinicsQuery.data.map((clinic) => (
        <article key={clinic._id} className="surface-card flex flex-col gap-3 p-5">
          <div className="flex items-start justify-between gap-3">
            <span className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <Building2 className="size-5" aria-hidden="true" />
            </span>
            {clinic.isVerified && (
              <Badge
                variant="outline"
                className="gap-1 border-primary/25 bg-primary/10 text-primary"
              >
                <ShieldCheck aria-hidden="true" />
                Verified
              </Badge>
            )}
          </div>
          <div className="space-y-1">
            <h3 className="font-heading text-base font-semibold">
              {clinic.name}
            </h3>
            <p className="flex items-center gap-1.5 text-sm text-muted-foreground">
              <MapPin className="size-3.5" aria-hidden="true" />
              {clinic.city}
              {clinic.country ? `, ${clinic.country}` : ""}
            </p>
          </div>
          {clinic.bio && (
            <p className="line-clamp-3 text-sm leading-relaxed text-muted-foreground">
              {clinic.bio}
            </p>
          )}
          {clinic.services && clinic.services.length > 0 && (
            <div className="mt-auto flex flex-wrap gap-1.5 pt-1">
              {clinic.services.slice(0, 4).map((service) => (
                <Badge key={service} variant="secondary" className="font-normal">
                  {service}
                </Badge>
              ))}
            </div>
          )}
        </article>
      ))}
    </div>
  );
}
