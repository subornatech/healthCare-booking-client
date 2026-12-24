import {
  CalendarClock,
  CreditCard,
  Search,
  Stethoscope,
  type LucideIcon,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Container, Section } from "@/components/design/container";

type Step = {
  step: string;
  title: string;
  description: string;
  icon: LucideIcon;
};

const steps: Step[] = [
  {
    step: "01",
    title: "Find Doctor",
    description:
      "Search verified specialists by specialty, department, city or consultation fee.",
    icon: Search,
  },
  {
    step: "02",
    title: "Pick Slot",
    description:
      "Choose an available time that fits your schedule — online or in person.",
    icon: CalendarClock,
  },
  {
    step: "03",
    title: "Instant Payment",
    description:
      "Pay securely through the checkout; the server verifies every transaction.",
    icon: CreditCard,
  },
  {
    step: "04",
    title: "Get Consultation",
    description:
      "Meet your doctor, then keep notes and follow-ups in your care timeline.",
    icon: Stethoscope,
  },
];

/** Four-step patient workflow — static, accurate product copy. */
export function HowItWorks() {
  return (
    <Section id="how-it-works" className="scroll-mt-24 border-t">
      <Container className="space-y-10">
        <div className="mx-auto max-w-2xl space-y-3 text-center">
          <Badge variant="outline">How it works</Badge>
          <h2 className="font-heading text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
            From search to consultation in four steps
          </h2>
          <p className="text-muted-foreground">
            A clear path to care — no phone queues, no paperwork.
          </p>
        </div>

        <ol className="relative grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-6 right-8 left-8 hidden h-px bg-gradient-to-r from-transparent via-[#14B8A6]/40 to-transparent lg:block"
          />
          {steps.map((item) => (
            <li
              key={item.step}
              className="surface-card relative flex flex-col gap-3 p-5"
            >
              <div className="flex items-center justify-between">
                <span className="flex size-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#0F766E] to-[#14B8A6] text-white shadow-soft">
                  <item.icon className="size-5" aria-hidden="true" />
                </span>
                <span className="font-heading text-sm font-semibold text-[#0F766E] dark:text-[#14B8A6]">
                  {item.step}
                </span>
              </div>
              <h3 className="font-heading text-base font-semibold">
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
  );
}
