"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { motion, MotionConfig } from "motion/react";
import {
  ChevronLeft,
  ChevronRight,
  MessageSquareQuote,
  ShieldCheck,
  Star,
} from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Container, Section } from "@/components/design/container";
import { EmptyState, ErrorState } from "@/components/design/states";
import { homeService } from "@/features/home/api/home.service";
import { formatReviewDate, getInitials } from "@/lib/format";
import { queryKeys } from "@/lib/query/keys";

/**
 * Patient testimonial slider backed by `GET /reviews/featured`.
 *
 * Reviews can only be created for completed appointments, and the endpoint
 * returns recent 4–5 star reviews with a written comment. When there are no
 * reviews yet we show an honest empty state instead of sample quotes.
 */
export function Testimonials() {
  const reviewsQuery = useQuery({
    queryKey: queryKeys.home.featuredReviews(),
    queryFn: () => homeService.featuredReviews(6),
  });

  const reviews = reviewsQuery.data ?? [];
  const [index, setIndex] = useState(0);

  const activeIndex = reviews.length > 0 ? Math.min(index, reviews.length - 1) : 0;
  const active = reviews[activeIndex];

  function goTo(next: number) {
    if (reviews.length === 0) return;
    setIndex((next + reviews.length) % reviews.length);
  }

  return (
    <Section className="border-t">
      <Container className="space-y-10">
        <div className="mx-auto max-w-2xl space-y-3 text-center">
          <Badge variant="outline">Patient voices</Badge>
          <h2 className="font-heading text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
            What patients say after their visit
          </h2>
          <p className="text-muted-foreground">
            Recent reviews from completed consultations on CareSync.
          </p>
        </div>

        {reviewsQuery.isPending ? (
          <div className="surface-card mx-auto max-w-3xl space-y-4 p-6 sm:p-8">
            <Skeleton className="h-4 w-28" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-5/6" />
            <Skeleton className="h-4 w-2/3" />
            <div className="flex items-center gap-3 pt-2">
              <Skeleton className="size-10 rounded-full" />
              <div className="space-y-1.5">
                <Skeleton className="h-3.5 w-32" />
                <Skeleton className="h-3 w-24" />
              </div>
            </div>
          </div>
        ) : reviewsQuery.isError ? (
          <ErrorState
            title="We could not load patient reviews"
            description="The CareSync API did not respond. Please try again."
            onRetry={() => void reviewsQuery.refetch()}
          />
        ) : reviews.length === 0 || !active ? (
          <EmptyState
            icon={MessageSquareQuote}
            title="No patient reviews yet"
            description="Reviews are published after completed consultations. New testimonials will appear here as patients share their visits."
          />
        ) : (
          <MotionConfig reducedMotion="user">
            <div
              className="mx-auto max-w-3xl"
              role="region"
              aria-roledescription="carousel"
              aria-label="Patient testimonials"
            >
              <motion.figure
                key={active._id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="surface-raised space-y-5 p-6 sm:p-8"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div
                    className="flex items-center gap-1"
                    aria-label={`${active.rating} out of 5 stars`}
                  >
                    {Array.from({ length: 5 }, (_, starIndex) => (
                      <Star
                        key={starIndex}
                        aria-hidden="true"
                        className={
                          starIndex < active.rating
                            ? "size-4 fill-warning text-warning"
                            : "size-4 text-muted-foreground/30"
                        }
                      />
                    ))}
                  </div>
                  <Badge
                    variant="outline"
                    className="gap-1 border-primary/25 bg-primary/10 text-primary"
                  >
                    <ShieldCheck aria-hidden="true" />
                    Verified visit
                  </Badge>
                </div>

                <blockquote className="text-base leading-relaxed text-foreground sm:text-lg">
                  “{active.comment}”
                </blockquote>

                <figcaption className="flex flex-wrap items-center justify-between gap-4 border-t pt-5">
                  <div className="flex items-center gap-3">
                    <Avatar className="size-10 ring-2 ring-primary/15">
                      <AvatarImage
                        src={active.patient?.image || undefined}
                        alt=""
                      />
                      <AvatarFallback className="bg-gradient-to-br from-brand to-brand-accent text-xs font-semibold text-white">
                        {getInitials(active.patient?.name ?? "Patient")}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="text-sm font-semibold">
                        {active.patient?.name || "Verified patient"}
                      </p>
                      {active.operator?.name && (
                        <p className="text-xs text-muted-foreground">
                          {active.operator.name}
                          {active.operator.specialization
                            ? ` · ${active.operator.specialization}`
                            : ""}
                        </p>
                      )}
                    </div>
                  </div>
                  {formatReviewDate(active.createdAt) && (
                    <p className="text-xs text-muted-foreground">
                      {formatReviewDate(active.createdAt)}
                    </p>
                  )}
                </figcaption>
              </motion.figure>

              {reviews.length > 1 && (
                <div className="mt-5 flex items-center justify-center gap-4">
                  <Button
                    type="button"
                    variant="outline"
                    size="icon-sm"
                    aria-label="Previous testimonial"
                    onClick={() => goTo(activeIndex - 1)}
                  >
                    <ChevronLeft aria-hidden="true" />
                  </Button>
                  <div className="flex items-center gap-1.5">
                    {reviews.map((review, reviewIndex) => (
                      <button
                        key={review._id}
                        type="button"
                        aria-label={`Show testimonial ${reviewIndex + 1} of ${reviews.length}`}
                        aria-current={reviewIndex === activeIndex}
                        onClick={() => setIndex(reviewIndex)}
                        className={
                          reviewIndex === activeIndex
                            ? "h-2 w-6 rounded-full bg-primary transition-all outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
                            : "size-2 rounded-full bg-border transition-all outline-none hover:bg-primary/40 focus-visible:ring-3 focus-visible:ring-ring/50"
                        }
                      />
                    ))}
                  </div>
                  <Button
                    type="button"
                    variant="outline"
                    size="icon-sm"
                    aria-label="Next testimonial"
                    onClick={() => goTo(activeIndex + 1)}
                  >
                    <ChevronRight aria-hidden="true" />
                  </Button>
                </div>
              )}
            </div>
          </MotionConfig>
        )}
      </Container>
    </Section>
  );
}
