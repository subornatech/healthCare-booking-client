import Link from "next/link";
import { CalendarPlus, Clock, MapPin, ShieldCheck, Star } from "lucide-react";
import { cn } from "cn";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  formatConsultationFee,
  getInitials,
} from "@/lib/format";
import type { Doctor } from "@/types/domain";

type DoctorCardProps = {
  doctor: Doctor;
  /** Optional department label resolved from the departments catalogue. */
  departmentName?: string;
  className?: string;
};

/**
 * Verified doctor card used on the homepage and the `/doctors` catalogue.
 *
 * Only verified, active Doctor operators reach public APIs, so every rendered
 * card is bookable. Clinic operators are excluded server-side.
 */
export function DoctorCard({
  doctor,
  departmentName,
  className,
}: DoctorCardProps) {
  const departmentLabel =
    departmentName ??
    (typeof doctor.department === "object" && doctor.department !== null
      ? doctor.department.name
      : undefined);

  const rating =
    typeof doctor.ratingAverage === "number" && doctor.ratingCount
      ? doctor.ratingAverage.toFixed(1)
      : null;

  return (
    <article
      className={cn(
        "surface-card card-hover flex h-full flex-col gap-4 p-5",
        className,
      )}
    >
      <div className="flex items-start gap-4">
        <Avatar className="size-14 shrink-0 ring-2 ring-primary/15">
          <AvatarImage
            src={doctor.profileImage || undefined}
            alt={`Portrait of ${doctor.name}`}
          />
          <AvatarFallback className="bg-gradient-to-br from-brand to-brand-accent text-base font-semibold text-white">
            {getInitials(doctor.name)}
          </AvatarFallback>
        </Avatar>

        <div className="min-w-0 flex-1 space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="truncate font-heading text-base font-semibold">
              {doctor.name}
            </h3>
            {doctor.isVerified && (
              <Badge
                variant="outline"
                className="gap-1 border-primary/25 bg-primary/10 text-primary"
              >
                <ShieldCheck aria-hidden="true" />
                Verified
              </Badge>
            )}
          </div>
          <p className="text-sm font-medium text-primary">
            {doctor.specialization || "General practice"}
          </p>
          {departmentLabel && (
            <p className="text-xs text-muted-foreground">{departmentLabel}</p>
          )}
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-sm text-muted-foreground">
        {doctor.city && (
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="size-3.5" aria-hidden="true" />
            {doctor.city}
            {doctor.country ? `, ${doctor.country}` : ""}
          </span>
        )}
        {typeof doctor.experience === "number" && (
          <span className="inline-flex items-center gap-1.5">
            <Clock className="size-3.5" aria-hidden="true" />
            {doctor.experience} yr{doctor.experience === 1 ? "" : "s"} experience
          </span>
        )}
      </div>

      {doctor.bio && (
        <p className="line-clamp-2 text-sm leading-relaxed text-muted-foreground">
          {doctor.bio}
        </p>
      )}

      <div className="mt-auto flex items-center justify-between gap-3 border-t pt-4">
        <div className="space-y-1">
          <div className="flex items-center gap-1.5 text-sm">
            <Star
              className="size-4 fill-warning text-warning"
              aria-hidden="true"
            />
            {rating ? (
              <>
                <span className="font-medium">{rating}</span>
                <span className="text-xs text-muted-foreground">
                  ({doctor.ratingCount} review
                  {doctor.ratingCount === 1 ? "" : "s"})
                </span>
              </>
            ) : (
              <span className="text-xs text-muted-foreground">
                No ratings yet
              </span>
            )}
          </div>
          <p className="text-sm font-semibold">
            {formatConsultationFee(doctor.consultationFee)}
          </p>
        </div>

        <Button asChild size="sm">
          <Link
            href={`/patient/appointments?doctorId=${encodeURIComponent(doctor._id)}`}
            aria-label={`Book an appointment with ${doctor.name}`}
          >
            <CalendarPlus aria-hidden="true" />
            Book now
          </Link>
        </Button>
      </div>
    </article>
  );
}
