import type { Metadata } from "next";
import Link from "next/link";
import {
  AlertTriangle,
  Clock,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  ShieldCheck,
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Container, Section } from "@/components/design/container";
import { PageHeader } from "@/components/design/page-header";
import { siteConfig } from "@/config/site";
import { ContactForm } from "@/features/contact/components/contact-form";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Reach CareSync support, browse frequently asked questions and find emergency guidance.",
};

const faqs = [
  {
    question: "How do I book an appointment?",
    answer:
      "Create a free patient account, search the doctor directory for a verified specialist, choose an available slot and complete the secure checkout. Your appointments and visit details appear in your patient workspace.",
  },
  {
    question: "How do I know a doctor is verified?",
    answer:
      "Doctor and clinic profiles are submitted for admin review before they become visible publicly. Only verified, active doctors appear in the directory and on the homepage.",
  },
  {
    question: "Can I change or cancel an appointment?",
    answer:
      "Sign in to your patient workspace to manage your upcoming visits, or send us a support request with your appointment details and email address and our team will help.",
  },
  {
    question: "How do I reset my password?",
    answer:
      "Use the “Forgot password?” link on the sign-in page. We will email a secure reset link to the address on your account.",
  },
  {
    question: "I run a clinic. How do I join CareSync?",
    answer:
      "Register for an Operator account, complete your clinic or doctor profile and submit your verification details. Our admin team reviews each application before your profile goes live.",
  },
  {
    question: "How is my information protected?",
    answer:
      "Sessions are stored in httpOnly cookies, passwords are hashed, and every protected API request is authorized on the server. Secrets such as payment and image-hosting keys never reach the browser.",
  },
];

/**
 * Contact page.
 *
 * The support form writes to the existing support-ticket model through
 * `POST /support-tickets`. No unverified phone number, emergency number or
 * street address is published here.
 */
export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Talk to the CareSync team"
        description="Questions about an account, a booking or onboarding your clinic? Send a support request and we will reply within one business day."
        flush
      />

      <Section compact>
        <Container className="space-y-12">
          <Alert className="border-warning/40 bg-warning/10 text-foreground">
            <AlertTriangle aria-hidden="true" />
            <AlertTitle>This is not an emergency service</AlertTitle>
            <AlertDescription>
              If you or someone else is in immediate danger or experiencing a
              medical emergency, contact your local emergency services or go to
              the nearest emergency department right away. Do not wait for a
              reply through this form.
            </AlertDescription>
          </Alert>

          <div className="grid gap-6 lg:grid-cols-[1.35fr_0.65fr] lg:items-start">
            <div className="surface-card p-5 sm:p-6">
              <ContactForm />
            </div>

            <div className="space-y-5">
              <Card className="shadow-soft">
                <CardHeader>
                  <span className="flex size-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Mail className="size-4" aria-hidden="true" />
                  </span>
                  <CardTitle className="text-base">Email support</CardTitle>
                  <CardDescription>
                    Best for account, booking and payment questions.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <a
                    href={siteConfig.links.support}
                    className="font-medium text-primary outline-none hover:underline focus-visible:ring-3 focus-visible:ring-ring/50"
                  >
                    support@caresync.example
                  </a>
                </CardContent>
              </Card>

              <Card className="shadow-soft">
                <CardHeader>
                  <span className="flex size-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Phone className="size-4" aria-hidden="true" />
                  </span>
                  <CardTitle className="text-base">Support hotline</CardTitle>
                  <CardDescription>
                    No public phone hotline is published yet.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-2">
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    We do not publish an unverified phone number. Use the form
                    or email us and our team will reply by email.
                  </p>
                </CardContent>
              </Card>

              <Card className="shadow-soft">
                <CardHeader>
                  <span className="flex size-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Clock className="size-4" aria-hidden="true" />
                  </span>
                  <CardTitle className="text-base">Response times</CardTitle>
                  <CardDescription>
                    Typical reply within one business day.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-2 text-sm text-muted-foreground">
                  <p className="flex items-center gap-2">
                    <MessageSquare className="size-3.5 text-primary" aria-hidden="true" />
                    Every message creates a ticket with a reference code.
                  </p>
                  <p className="flex items-center gap-2">
                    <ShieldCheck className="size-3.5 text-primary" aria-hidden="true" />
                    Never share passwords or full card numbers.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-[1fr_1fr] lg:items-start">
            <div className="space-y-5">
              <div className="space-y-2">
                <Badge variant="outline">FAQ</Badge>
                <h2 className="font-heading text-2xl font-semibold tracking-tight">
                  Frequently asked questions
                </h2>
              </div>
              <Accordion type="single" collapsible className="surface-card px-4 sm:px-5">
                {faqs.map((faq) => (
                  <FaqItem key={faq.question} question={faq.question} answer={faq.answer} />
                ))}
              </Accordion>
            </div>

            <div className="space-y-4">
              <div className="space-y-2">
                <Badge variant="outline">Service region</Badge>
                <h2 className="font-heading text-2xl font-semibold tracking-tight">
                  Where CareSync operates
                </h2>
              </div>
              <div className="surface-card space-y-4 p-4 sm:p-5">
                <div className="overflow-hidden rounded-xl border">
                  <iframe
                    title="Map of the CareSync service region — Bangladesh"
                    src="https://www.openstreetmap.org/export/embed.html?bbox=87.8%2C20.4%2C92.8%2C26.9&layer=mapnik"
                    className="h-72 w-full border-0"
                    loading="lazy"
                  />
                </div>
                <p className="flex items-start gap-2 text-sm leading-relaxed text-muted-foreground">
                  <MapPin className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                  <span>
                    CareSync is an online-first coordination platform and
                    Bangladesh is the default service country for operator
                    profiles. We do not publish a street address or office pin
                    until a verified physical location is confirmed. Verified
                    partner clinics are listed in the{" "}
                    <Link
                      href="/about"
                      className="font-medium text-primary underline-offset-4 outline-none hover:underline focus-visible:ring-3 focus-visible:ring-ring/50"
                    >
                      About
                    </Link>{" "}
                    page as they join.
                  </span>
                </p>
              </div>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}

function FaqItem({ question, answer }: { question: string; answer: string }) {
  return (
    <AccordionItem value={question}>
      <AccordionTrigger className="text-left text-sm font-medium">
        {question}
      </AccordionTrigger>
      <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
        {answer}
      </AccordionContent>
    </AccordionItem>
  );
}
