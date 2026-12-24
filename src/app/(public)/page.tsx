import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CalendarCheck,
  CalendarDays,
  HeartPulse,
  MessagesSquare,
  ShieldCheck,
  Stethoscope,
  Video,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Container, Section } from "@/components/design/container";
import { siteConfig } from "@/config/site";
import { HomeHero } from "@/features/home/components/home-hero";
import { FeaturedDoctors } from "@/features/home/components/featured-doctors";
import { DepartmentsSection } from "@/features/home/components/departments-section";
import { HowItWorks } from "@/features/home/components/how-it-works";
import { TrustMetrics } from "@/features/home/components/trust-metrics";
import { Testimonials } from "@/features/home/components/testimonials";

export const metadata: Metadata = {
  title: `${siteConfig.name} — ${siteConfig.tagline}`,
  description: siteConfig.description,
};

const features = [
  {
    icon: CalendarCheck,
    title: "Real-time availability",
    description:
      "See live schedules across clinics and specialists, then book in seconds without a phone call.",
  },
  {
    icon: Video,
    title: "Telehealth ready",
    description:
      "Join secure video consultations from the same appointment you booked — one link, one timeline.",
  },
  {
    icon: ShieldCheck,
    title: "Role-aware workspaces",
    description:
      "Patients, operators and administrators each see only the tools their work requires.",
  },
  {
    icon: MessagesSquare,
    title: "AI visit companion",
    description:
      "Prepare better appointments with a general-health assistant that keeps context between visits.",
  },
  {
    icon: CalendarDays,
    title: "Schedule coordination",
    description:
      "Operators manage clinicians, buffers and blackout dates from a single operational view.",
  },
  {
    icon: HeartPulse,
    title: "Continuity of care",
    description:
      "Visit history, notes and follow-ups stay attached to the patient, not to a single clinic.",
  },
];

const roles = [
  {
    label: "Patients",
    href: "/register",
    cta: "Book your first visit",
    icon: HeartPulse,
    points: [
      "Search verified specialists",
      "Manage upcoming appointments",
      "Join telehealth visits in one click",
    ],
  },
  {
    label: "Clinics & doctors",
    href: "/register",
    cta: "Set up your clinic",
    icon: Stethoscope,
    points: [
      "Publish schedules and fees",
      "Coordinate staff and rooms",
      "Track clinic performance",
    ],
  },
  {
    label: "Administrators",
    href: "/login",
    cta: "Sign in to console",
    icon: ShieldCheck,
    points: [
      "Review professional verification",
      "Manage platform access",
      "Monitor operational health",
    ],
  },
];

/**
 * Public homepage.
 *
 * Server Component shell composing focused client sections: the hero search,
 * featured doctors, departments, live trust metrics and patient reviews all
 * read from the Express API. Nothing on this page is fabricated data.
 */
export default function HomePage() {
  return (
    <>
      <HomeHero />
      <FeaturedDoctors />
      <DepartmentsSection />
      <HowItWorks />
      <TrustMetrics />
      <Testimonials />

      {/* Features */}
      <Section className="border-t bg-muted/20">
        <Container className="space-y-10">
          <div className="mx-auto max-w-2xl space-y-3 text-center">
            <Badge variant="outline">Platform</Badge>
            <h2 className="font-heading text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
              Everything a modern care journey needs
            </h2>
            <p className="text-muted-foreground">
              One foundation for discovery, scheduling, telehealth and
              operations — without stitching five tools together.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <article
                key={feature.title}
                id={feature.title === "AI visit companion" ? "ai-assistant" : undefined}
                className="surface-card card-hover scroll-mt-24 p-5"
              >
                <span className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <feature.icon className="size-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-heading text-base font-semibold">
                  {feature.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                  {feature.description}
                </p>
              </article>
            ))}
          </div>
        </Container>
      </Section>

      {/* Roles */}
      <Section className="border-t">
        <Container className="space-y-10">
          <div className="mx-auto max-w-2xl space-y-3 text-center">
            <Badge variant="outline">Who it&apos;s for</Badge>
            <h2 className="font-heading text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
              Three workspaces, one platform
            </h2>
          </div>

          <div className="grid gap-5 lg:grid-cols-3">
            {roles.map((role) => (
              <article
                key={role.label}
                className="surface-card flex flex-col p-6"
              >
                <span className="flex size-10 items-center justify-center rounded-xl bg-care/15 text-care-foreground">
                  <role.icon className="size-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-heading text-lg font-semibold">
                  {role.label}
                </h3>
                <ul className="mt-3 flex-1 space-y-2 text-sm text-muted-foreground">
                  {role.points.map((point) => (
                    <li key={point} className="flex items-start gap-2">
                      <span
                        aria-hidden="true"
                        className="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary"
                      />
                      {point}
                    </li>
                  ))}
                </ul>
                <Button asChild variant="outline" className="mt-6">
                  <Link href={role.href}>
                    {role.cta}
                    <ArrowRight aria-hidden="true" />
                  </Link>
                </Button>
              </article>
            ))}
          </div>
        </Container>
      </Section>

      {/* CTA */}
      <Section className="border-t bg-muted/20">
        <Container>
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#0F766E] to-[#14B8A6] px-6 py-12 text-center text-white sm:px-12">
            <div
              aria-hidden="true"
              className="hero-grid pointer-events-none absolute inset-0 opacity-25"
            />
            <div className="relative space-y-4">
              <h2 className="mx-auto max-w-2xl font-heading text-3xl font-semibold tracking-tight text-balance">
                Ready to coordinate care the modern way?
              </h2>
              <p className="mx-auto max-w-xl text-sm leading-relaxed text-white/85 sm:text-base">
                Create a patient account in under a minute, or set up your
                clinic workspace and publish your first schedule today.
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                <Button asChild size="lg" variant="secondary">
                  <Link href="/register">
                    Create account
                    <ArrowRight aria-hidden="true" />
                  </Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="border-white/30 bg-white/10 text-white hover:bg-white/20"
                >
                  <Link href="/pricing">View pricing</Link>
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
