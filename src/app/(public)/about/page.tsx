import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Building2,
  CalendarCheck,
  ClipboardCheck,
  Compass,
  Eye,
  Lock,
  ShieldCheck,
  Target,
  UserRoundCheck,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Container, Section } from "@/components/design/container";
import { PageHeader } from "@/components/design/page-header";
import { PartnerCentres } from "@/features/about/components/partner-centres";

export const metadata: Metadata = {
  title: "About",
  description:
    "CareSync's story, vision, mission, clinical standards and verified partner medical centres.",
};

const pillars = [
  {
    icon: Compass,
    label: "Our vision",
    title: "One coordinated layer for every care journey",
    description:
      "A health system where patients, doctors, clinics and administrators work from the same accurate timeline instead of chasing separate phone calls, spreadsheets and paper forms.",
  },
  {
    icon: Target,
    label: "Our mission",
    title: "Make verified care easy to find and book",
    description:
      "Give patients a trustworthy directory of verified specialists, transparent consultation fees and a booking flow that takes minutes — while giving operators calm tools to run their schedules.",
  },
  {
    icon: BookOpen,
    label: "Our story",
    title: "Built around the waiting patient",
    description:
      "CareSync started from a simple frustration: booking a visit usually means a phone call, a paper form and a reminder that arrives too late. We are rebuilding that coordination layer from the ground up, role by role.",
  },
];

/** Sample structure only — no invented names, degrees or credentials. */
const advisorySeats = [
  {
    role: "Clinical advisory seat",
    focus:
      "Reviews clinical safety guidance, escalation pathways and the boundaries of non-diagnostic content.",
  },
  {
    role: "Patient safety & privacy seat",
    focus:
      "Reviews consent language, data minimisation, complaint handling and patient-facing disclosures.",
  },
  {
    role: "Operations & quality seat",
    focus:
      "Reviews operator verification standards, service levels and audit reporting across the network.",
  },
];

const standards = [
  {
    icon: UserRoundCheck,
    title: "Verified doctors only",
    description:
      "Doctor and clinic profiles go through admin review before they appear publicly. Only verified, active Doctor operators are listed in the doctor directory.",
  },
  {
    icon: CalendarCheck,
    title: "Concurrency-safe booking",
    description:
      "A slot can only belong to one patient. Slot claims are atomic at the database level, so two simultaneous requests cannot double-book the same time.",
  },
  {
    icon: ShieldCheck,
    title: "Server-verified payments",
    description:
      "Payment success is confirmed by the server against the payment gateway. A browser redirect is never treated as proof of payment.",
  },
  {
    icon: Lock,
    title: "Privacy by default",
    description:
      "Sessions live in httpOnly cookies, passwords are hashed, and every protected API request is authorized on the server. Payment and image-hosting keys never reach the browser.",
  },
];

const privacyQuality = [
  {
    title: "Data minimisation",
    description:
      "We collect only the profile and booking details needed to deliver care coordination, and identity always comes from the verified session — never from a request body.",
  },
  {
    title: "Transparent figures",
    description:
      "Public trust metrics on the homepage are counted live from the platform database. We never present placeholder numbers as real statistics or testimonials.",
  },
  {
    title: "Clear boundaries",
    description:
      "CareSync is not an emergency service, and the AI visit companion is non-diagnostic. For emergencies, patients are directed to local emergency services.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About"
        title="Care that stays coordinated"
        description="CareSync connects patients, clinics and administrators around one accurate, shared timeline — with verification, privacy and patient safety built in."
        flush
      />

      <Section compact>
        <Container className="space-y-16">
          {/* Story, vision, mission */}
          <div className="grid gap-5 lg:grid-cols-3">
            {pillars.map((pillar) => (
              <article key={pillar.label} className="surface-card flex flex-col gap-4 p-6">
                <span className="flex size-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#0F766E]/12 to-[#14B8A6]/15 text-[#0F766E] dark:text-[#14B8A6]">
                  <pillar.icon className="size-5" aria-hidden="true" />
                </span>
                <div className="space-y-2">
                  <Badge variant="outline">{pillar.label}</Badge>
                  <h2 className="font-heading text-xl font-semibold tracking-tight">
                    {pillar.title}
                  </h2>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {pillar.description}
                  </p>
                </div>
              </article>
            ))}
          </div>

          {/* Advisory team — explicitly sample content */}
          <div className="space-y-6">
            <div className="max-w-3xl space-y-3">
              <Badge
                variant="secondary"
                className="border border-warning/30 bg-warning/10 text-foreground"
              >
                Sample structure · advisors to be announced
              </Badge>
              <h2 className="font-heading text-2xl font-semibold tracking-tight">
                Healthcare advisory team
              </h2>
              <p className="text-sm leading-relaxed text-muted-foreground">
                We do not invent doctors, credentials or affiliations. The
                seats below describe the advisory structure CareSync is
                establishing; names and verified credentials will be published
                here only after appointments are confirmed.
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-3">
              {advisorySeats.map((seat) => (
                <article
                  key={seat.role}
                  className="surface-card border-dashed p-5"
                >
                  <Badge variant="outline" className="text-[11px]">
                    Sample placeholder
                  </Badge>
                  <h3 className="mt-3 font-heading text-base font-semibold">
                    {seat.role}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                    {seat.focus}
                  </p>
                  <p className="mt-4 text-xs font-medium text-muted-foreground">
                    Advisor name and credentials: to be announced
                  </p>
                </article>
              ))}
            </div>
          </div>

          {/* Partner medical centres — live verified clinics only */}
          <div className="space-y-6">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div className="max-w-2xl space-y-3">
                <Badge variant="outline" className="gap-1.5">
                  <Building2 className="size-3.5" aria-hidden="true" />
                  Partner medical centres
                </Badge>
                <h2 className="font-heading text-2xl font-semibold tracking-tight">
                  Verified clinics in the CareSync network
                </h2>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  Partner centres are shown from live, admin-verified clinic
                  profiles. We never list invented partnerships or sample
                  hospital names.
                </p>
              </div>
              <Button asChild variant="outline" className="w-fit">
                <Link href="/doctors">
                  Find a doctor
                  <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
            </div>

            <PartnerCentres />
          </div>

          {/* Clinical standards & patient safety */}
          <div className="space-y-6">
            <div className="max-w-3xl space-y-3">
              <Badge variant="outline" className="gap-1.5">
                <ClipboardCheck className="size-3.5" aria-hidden="true" />
                Clinical standards & patient safety
              </Badge>
              <h2 className="font-heading text-2xl font-semibold tracking-tight">
                Trust is engineered, not asserted
              </h2>
              <p className="text-sm leading-relaxed text-muted-foreground">
                These are the safeguards implemented in the platform today.
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              {standards.map((standard) => (
                <article key={standard.title} className="surface-card p-5">
                  <span className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <standard.icon className="size-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-3 font-heading text-base font-semibold">
                    {standard.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                    {standard.description}
                  </p>
                </article>
              ))}
            </div>
          </div>

          {/* Privacy & quality */}
          <div className="grid gap-6 lg:grid-cols-[1fr_1.1fr] lg:items-start">
            <div className="space-y-3">
              <Badge variant="outline" className="gap-1.5">
                <Eye className="size-3.5" aria-hidden="true" />
                Privacy & quality
              </Badge>
              <h2 className="font-heading text-2xl font-semibold tracking-tight">
                Calm, accountable software
              </h2>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Clinical software should reduce cognitive load and protect the
                people using it. We design for clarity under pressure, keep
                authorization on the server, and measure quality with real
                data.
              </p>
              <p className="text-sm leading-relaxed text-muted-foreground">
                CareSync supports appointment booking and telehealth
                coordination. It does not provide emergency medical services.
              </p>
            </div>

            <ul className="space-y-4">
              {privacyQuality.map((item) => (
                <li
                  key={item.title}
                  className="surface-card flex flex-col gap-1.5 border-l-4 border-l-[#14B8A6] p-5"
                >
                  <h3 className="font-heading text-base font-semibold">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          <div className="surface-card flex flex-col items-start gap-4 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <div className="space-y-1.5">
              <h2 className="font-heading text-xl font-semibold tracking-tight">
                Ready to book with a verified doctor?
              </h2>
              <p className="text-sm text-muted-foreground">
                Browse the catalogue or create a free patient account.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Button asChild>
                <Link href="/doctors">
                  Find doctors
                  <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
              <Button asChild variant="outline">
                <Link href="/contact">Contact support</Link>
              </Button>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
