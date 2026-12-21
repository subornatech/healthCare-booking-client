import type { Metadata } from "next";
import Link from "next/link";
import { Check, Info } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Container, Section } from "@/components/design/container";
import { PageHeader } from "@/components/design/page-header";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Transparent CareSync plans for patients, clinics and healthcare networks.",
};

const plans = [
  {
    name: "Patient",
    price: "$0",
    cadence: "forever",
    description: "Everything you need to find and book care.",
    highlighted: false,
    cta: "Create account",
    href: "/register",
    features: [
      "Search verified specialists",
      "Book in-clinic and video visits",
      "Appointment reminders",
      "Personal visit timeline",
    ],
  },
  {
    name: "Clinic",
    price: "$89",
    cadence: "per month",
    description: "For a single clinic or practice getting started.",
    highlighted: true,
    cta: "Start with Clinic",
    href: "/register",
    features: [
      "Everything in Patient",
      "Up to 10 clinician schedules",
      "Operator workspace and analytics",
      "Telehealth sessions",
      "Email support",
    ],
  },
  {
    name: "Network",
    price: "Custom",
    cadence: "annual",
    description: "Multi-site networks with advanced governance.",
    highlighted: false,
    cta: "Talk to sales",
    href: "/contact",
    features: [
      "Everything in Clinic",
      "Unlimited clinics and clinicians",
      "SSO and audit exports",
      "Dedicated onboarding",
      "Priority support",
    ],
  },
];

const comparison = [
  {
    feature: "Patient booking",
    values: ["Included", "Included", "Included"],
  },
  {
    feature: "Clinician schedules",
    values: ["—", "Up to 10", "Unlimited"],
  },
  {
    feature: "Telehealth",
    values: ["—", "Included", "Included"],
  },
  {
    feature: "Operator analytics",
    values: ["—", "Included", "Included"],
  },
  {
    feature: "SSO & audit exports",
    values: ["—", "—", "Included"],
  },
  {
    feature: "Support",
    values: ["Community", "Email", "Priority"],
  },
];

export default function PricingPage() {
  return (
    <>
      <PageHeader
        eyebrow="Pricing"
        title="Simple pricing that scales with care"
        description="Start free as a patient. Upgrade when your clinic needs schedules, telehealth and reporting."
        flush
      />

      <Section compact>
        <Container className="space-y-10">
          <div className="grid gap-5 lg:grid-cols-3">
            {plans.map((plan) => (
              <Card
                key={plan.name}
                className={
                  plan.highlighted
                    ? "relative shadow-lifted ring-2 ring-primary/40"
                    : "shadow-soft"
                }
              >
                {plan.highlighted && (
                  <Badge className="absolute -top-2.5 left-1/2 -translate-x-1/2">
                    Most popular
                  </Badge>
                )}
                <CardHeader>
                  <CardTitle className="text-lg">{plan.name}</CardTitle>
                  <CardDescription>{plan.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="flex items-baseline gap-1.5">
                    <span className="font-heading text-4xl font-semibold tracking-tight">
                      {plan.price}
                    </span>
                    <span className="text-sm text-muted-foreground">
                      {plan.cadence}
                    </span>
                  </p>
                  <ul className="mt-5 space-y-2.5 text-sm">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2">
                        <Check
                          className="mt-0.5 size-4 shrink-0 text-success"
                          aria-hidden="true"
                        />
                        <span className="text-muted-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
                <CardFooter>
                  <Button
                    asChild
                    className="w-full"
                    variant={plan.highlighted ? "default" : "outline"}
                    size="lg"
                  >
                    <Link href={plan.href}>{plan.cta}</Link>
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>

          <div className="surface-card overflow-hidden">
            <div className="flex items-center gap-2 border-b px-4 py-3">
              <Info className="size-4 text-muted-foreground" aria-hidden="true" />
              <h2 className="text-sm font-semibold">Compare plans</h2>
            </div>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-1/2">Capability</TableHead>
                  <TableHead>Patient</TableHead>
                  <TableHead>Clinic</TableHead>
                  <TableHead>Network</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {comparison.map((row) => (
                  <TableRow key={row.feature}>
                    <TableCell className="font-medium">{row.feature}</TableCell>
                    {row.values.map((value, index) => (
                      <TableCell
                        key={`${row.feature}-${index}`}
                        className="text-muted-foreground"
                      >
                        {value}
                      </TableCell>
                    ))}
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          <p className="text-center text-sm text-muted-foreground">
            Prices in USD, excluding local tax. Need something specific?{" "}
            <Link
              href="/contact"
              className="font-medium text-primary underline-offset-4 hover:underline"
            >
              Contact us
            </Link>
            .
          </p>
        </Container>
      </Section>
    </>
  );
}
