import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Eye, HandHeart, Layers, Lock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Container, Section } from "@/components/design/container";
import { PageHeader } from "@/components/design/page-header";

export const metadata: Metadata = {
  title: "About",
  description:
    "Why CareSync exists: one coordinated layer for patients, clinics and administrators.",
};

const values = [
  {
    icon: HandHeart,
    title: "Care first",
    description:
      "Every screen decision starts with the person waiting for an appointment, not the dashboard that reports on it.",
  },
  {
    icon: Lock,
    title: "Privacy by default",
    description:
      "Sessions live in httpOnly cookies, secrets stay on the server, and the browser is never trusted with authorization.",
  },
  {
    icon: Layers,
    title: "One source of truth",
    description:
      "Schedules, payments and visit history are shared across roles instead of duplicated in spreadsheets.",
  },
  {
    icon: Eye,
    title: "Calm interfaces",
    description:
      "Clinical software should reduce cognitive load. We design for clarity under pressure.",
  },
];

const timeline = [
  {
    period: "Foundation",
    title: "A scalable frontend architecture",
    description:
      "Feature-based modules, centralized API and auth clients, and a design system shared by every route.",
  },
  {
    period: "Booking",
    title: "Specialist discovery and scheduling",
    description:
      "Search, availability, secure payment and reminders built on the same typed service layer.",
  },
  {
    period: "Telehealth",
    title: "Visits that happen where you booked",
    description:
      "Video consultations, notes and follow-ups attached to the appointment record.",
  },
  {
    period: "Intelligence",
    title: "An assistant that prepares you",
    description:
      "A general-health companion that helps patients arrive informed and operators stay ahead.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About"
        title="We are rebuilding the coordination layer for care"
        description="CareSync connects patients, clinics and administrators around one accurate, shared timeline."
        flush
      />

      <Section compact>
        <Container className="space-y-14">
          <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr] lg:items-start">
            <div className="space-y-4">
              <h2 className="font-heading text-2xl font-semibold tracking-tight">
                The problem with care today
              </h2>
              <p className="leading-relaxed text-muted-foreground">
                Booking a visit usually means a phone call, a paper form, and a
                reminder that arrives too late. Clinicians juggle three systems
                to answer one question: when is this patient coming back?
              </p>
              <p className="leading-relaxed text-muted-foreground">
                CareSync replaces that fragmentation with a single platform.
                Patients discover and book care, operators run the schedule,
                and administrators keep the whole network trustworthy — each
                with a workspace built for their role.
              </p>
              <Button asChild className="mt-2">
                <Link href="/register">
                  Create your account
                  <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
            </div>

            <div className="surface-card space-y-4 p-6">
              <Badge variant="secondary">Built for operators too</Badge>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Clinics get schedules, buffers, blackout dates and performance
                reporting in one place — without a separate admin tool or a
                spreadsheet export ritual.
              </p>
              <div className="grid grid-cols-2 gap-3 text-center">
                <div className="rounded-lg bg-muted/60 p-3">
                  <p className="font-heading text-xl font-semibold">3</p>
                  <p className="text-xs text-muted-foreground">
                    Purpose-built roles
                  </p>
                </div>
                <div className="rounded-lg bg-muted/60 p-3">
                  <p className="font-heading text-xl font-semibold">1</p>
                  <p className="text-xs text-muted-foreground">
                    Shared timeline
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <h2 className="font-heading text-2xl font-semibold tracking-tight">
              What we believe
            </h2>
            <div className="grid gap-5 sm:grid-cols-2">
              {values.map((value) => (
                <article key={value.title} className="surface-card p-5">
                  <span className="flex size-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <value.icon className="size-4.5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-3 font-heading text-base font-semibold">
                    {value.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                    {value.description}
                  </p>
                </article>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <h2 className="font-heading text-2xl font-semibold tracking-tight">
              Where we are heading
            </h2>
            <ol className="space-y-4">
              {timeline.map((item) => (
                <li
                  key={item.period}
                  className="flex flex-col gap-2 border-l-2 border-primary/30 pl-5 sm:flex-row sm:gap-6"
                >
                  <Badge variant="outline" className="h-fit w-fit shrink-0">
                    {item.period}
                  </Badge>
                  <div className="space-y-1 pb-2">
                    <h3 className="font-heading text-base font-semibold">
                      {item.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {item.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </Section>
    </>
  );
}
