import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowUpRight,
  Clock,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Container, Section } from "@/components/design/container";
import { PageHeader } from "@/components/design/page-header";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Reach the CareSync team for support, partnerships or clinic onboarding.",
};

const channels = [
  {
    icon: Mail,
    title: "Email support",
    value: "support@caresync.example",
    description: "Best for account and booking questions. Reply within 1 business day.",
    href: "mailto:support@caresync.example",
  },
  {
    icon: Phone,
    title: "Phone",
    value: "+1 (555) 010-4400",
    description: "Monday to Friday, 9:00–18:00 in your local timezone.",
    href: "tel:+15550104400",
  },
  {
    icon: MessageSquare,
    title: "Partnerships",
    value: "clinics@caresync.example",
    description: "Onboarding, network pricing and integration discussions.",
    href: "mailto:clinics@caresync.example",
  },
];

const offices = [
  { city: "Toronto", address: "88 Harbour Street, Suite 1200", timezone: "EST" },
  { city: "Berlin", address: "Friedrichstraße 210", timezone: "CET" },
];

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Talk to the CareSync team"
        description="Questions about an account, a booking, or rolling CareSync out across your network? We usually reply within one business day."
        flush
      />

      <Section compact>
        <Container className="space-y-10">
          <div className="grid gap-5 md:grid-cols-3">
            {channels.map((channel) => (
              <Card key={channel.title} className="shadow-soft">
                <CardHeader>
                  <span className="flex size-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <channel.icon className="size-4" aria-hidden="true" />
                  </span>
                  <CardTitle className="text-base">{channel.title}</CardTitle>
                  <CardDescription>{channel.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <a
                    href={channel.href}
                    className="inline-flex items-center gap-1 font-medium text-primary outline-none hover:underline focus-visible:ring-3 focus-visible:ring-ring/50"
                  >
                    {channel.value}
                    <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </a>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="grid gap-5 lg:grid-cols-[1.4fr_1fr]">
            <div className="surface-card p-6">
              <Badge variant="secondary">Response times</Badge>
              <h2 className="mt-3 font-heading text-xl font-semibold tracking-tight">
                What to expect when you reach out
              </h2>
              <dl className="mt-5 space-y-4 text-sm">
                <div className="flex items-start justify-between gap-4 border-b pb-4">
                  <dt className="text-muted-foreground">
                    Urgent booking issues
                  </dt>
                  <dd className="text-right font-medium">Within 4 hours</dd>
                </div>
                <div className="flex items-start justify-between gap-4 border-b pb-4">
                  <dt className="text-muted-foreground">Account questions</dt>
                  <dd className="text-right font-medium">1 business day</dd>
                </div>
                <div className="flex items-start justify-between gap-4 border-b pb-4">
                  <dt className="text-muted-foreground">
                    Clinic onboarding
                  </dt>
                  <dd className="text-right font-medium">2 business days</dd>
                </div>
                <div className="flex items-start justify-between gap-4">
                  <dt className="text-muted-foreground">
                    Security disclosures
                  </dt>
                  <dd className="text-right font-medium">Same day</dd>
                </div>
              </dl>
              <p className="mt-5 flex items-center gap-2 text-xs text-muted-foreground">
                <Clock className="size-3.5" aria-hidden="true" />
                Support hours: Monday–Friday, 9:00–18:00
              </p>
            </div>

            <div className="surface-card p-6">
              <Badge variant="secondary">Offices</Badge>
              <ul className="mt-4 space-y-5">
                {offices.map((office) => (
                  <li key={office.city} className="space-y-1">
                    <p className="flex items-center gap-2 font-medium">
                      <MapPin className="size-4 text-primary" aria-hidden="true" />
                      {office.city}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {office.address}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {office.timezone}
                    </p>
                  </li>
                ))}
              </ul>
              <Button asChild variant="outline" className="mt-6 w-full">
                <Link href="/pricing">See pricing first</Link>
              </Button>
            </div>
          </div>

          <div className="surface-card flex flex-col items-center gap-3 p-8 text-center">
            <h2 className="font-heading text-xl font-semibold tracking-tight">
              Prefer self-service?
            </h2>
            <p className="max-w-md text-sm text-muted-foreground">
              Most account actions — password resets, appointment changes and
              profile updates — are available directly in your workspace.
            </p>
            <div className="flex flex-wrap justify-center gap-2">
              <Button asChild>
                <Link href="/forgot-password">Reset password</Link>
              </Button>
              <Button asChild variant="outline">
                <Link href={siteConfig.links.support}>Email support</Link>
              </Button>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
