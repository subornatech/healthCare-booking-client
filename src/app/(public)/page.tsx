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

const steps = [
  {
    step: "01",
    title: "Find the right specialist",
    description:
      "Search by specialty, location and availability, with verified profiles and transparent fees.",
  },
  {
    step: "02",
    title: "Book or start a video visit",
    description:
      "Pick a slot that fits, pay securely, and receive everything you need to join on time.",
  },
  {
    step: "03",
    title: "Keep the relationship going",
    description:
      "Return visits, notes and reminders live in your workspace so nothing gets lost.",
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

/** Marketing landing page — Server Component, no client data fetching. */
export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <Section className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="hero-grid pointer-events-none absolute inset-0 opacity-60"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 right-0 size-[28rem] rounded-full bg-care/20 blur-3xl"
        />
        <Container className="relative flex flex-col items-center gap-6 text-center">
          <Badge variant="secondary" className="gap-1.5 px-3 py-1">
            <span
              aria-hidden="true"
              className="size-1.5 rounded-full bg-success"
            />
            Now onboarding clinics and specialists
          </Badge>

          <h1 className="max-w-4xl font-heading text-4xl font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl">
            Healthcare, <span className="text-gradient">perfectly</span>{" "}
            coordinated.
          </h1>

          <p className="max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            {siteConfig.description} Book in minutes, meet your specialist by
            video, and keep every visit in one secure timeline.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <Button asChild size="lg">
              <Link href="/register">
                Get started free
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/login">Sign in</Link>
            </Button>
          </div>

          <dl className="mt-6 grid w-full max-w-2xl grid-cols-3 gap-4 text-center">
            {[
              { value: "24/7", label: "Booking access" },
              { value: "3 roles", label: "Purpose-built spaces" },
              { value: "<2 min", label: "Average booking" },
            ].map((stat) => (
              <div key={stat.label} className="space-y-1">
                <dt className="sr-only">{stat.label}</dt>
                <dd className="font-heading text-2xl font-semibold tracking-tight sm:text-3xl">
                  {stat.value}
                </dd>
                <dd className="text-xs text-muted-foreground">{stat.label}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </Section>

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

      {/* How it works */}
      <Section id="how-it-works" className="scroll-mt-24">
        <Container className="space-y-10">
          <div className="mx-auto max-w-2xl space-y-3 text-center">
            <Badge variant="outline">How it works</Badge>
            <h2 className="font-heading text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
              From search to follow-up in three steps
            </h2>
          </div>

          <ol className="grid gap-6 md:grid-cols-3">
            {steps.map((item) => (
              <li
                key={item.step}
                id={item.step === "01" ? "specialists" : undefined}
                className="scroll-mt-24 space-y-3"
              >
                <span className="font-heading text-sm font-semibold text-primary">
                  {item.step}
                </span>
                <div className="h-px w-full bg-border" />
                <h3 className="font-heading text-lg font-semibold">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </li>
            ))}
          </ol>
        </Container>
      </Section>

      {/* Roles */}
      <Section id="clinics" className="scroll-mt-24 border-t bg-muted/20">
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
      <Section>
        <Container>
          <div className="relative overflow-hidden rounded-2xl bg-[oklch(0.32_0.09_220)] px-6 py-12 text-center text-primary-foreground sm:px-12 dark:bg-[oklch(0.22_0.06_230)]">
            <div
              aria-hidden="true"
              className="hero-grid pointer-events-none absolute inset-0 opacity-25"
            />
            <div className="relative space-y-4">
              <h2 className="mx-auto max-w-2xl font-heading text-3xl font-semibold tracking-tight text-balance">
                Ready to coordinate care the modern way?
              </h2>
              <p className="mx-auto max-w-xl text-sm leading-relaxed text-primary-foreground/75 sm:text-base">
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
                  className="border-white/25 bg-white/10 text-primary-foreground hover:bg-white/20"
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
