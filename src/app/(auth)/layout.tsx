import Link from "next/link";
import { CheckCircle2, HeartPulse, ShieldCheck, Sparkles } from "lucide-react";
import { Logo } from "@/components/design/logo";
import { ThemeToggle } from "@/components/design/theme-toggle";
import { siteConfig } from "@/config/site";

const highlights = [
  {
    icon: ShieldCheck,
    title: "Session-owned security",
    description:
      "Credentials never touch the browser. Better Auth runs on the Express API with httpOnly cookies.",
  },
  {
    icon: HeartPulse,
    title: "Built for every role",
    description:
      "Patients, operators and administrators each get a workspace designed around their day.",
  },
  {
    icon: Sparkles,
    title: "Calm by design",
    description:
      "A focused healthcare interface that keeps clinical noise out of the way.",
  },
];

/**
 * Authentication shell: brand panel + centered form column.
 * Server Component with static content.
 */
export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="grid min-h-dvh w-full lg:grid-cols-[1.05fr_1fr]">
      <section
        aria-label="About CareSync"
        className="relative hidden overflow-hidden bg-[oklch(0.32_0.09_220)] text-primary-foreground lg:flex lg:flex-col lg:justify-between lg:p-10 dark:bg-[oklch(0.2_0.06_230)]"
      >
        <div
          aria-hidden="true"
          className="hero-grid absolute inset-0 opacity-30"
        />
        <div
          aria-hidden="true"
          className="absolute -right-24 -top-24 size-96 rounded-full bg-care/25 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-32 -left-20 size-[26rem] rounded-full bg-primary/40 blur-3xl"
        />

        <div className="relative">
          <Logo inverted />
        </div>

        <div className="relative space-y-6">
          <p className="max-w-md font-heading text-3xl leading-tight font-semibold tracking-tight text-balance">
            Healthcare, perfectly coordinated.
          </p>
          <ul className="space-y-4">
            {highlights.map((item) => (
              <li key={item.title} className="flex gap-3">
                <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg bg-white/10">
                  <item.icon className="size-4" aria-hidden="true" />
                </span>
                <span className="space-y-0.5">
                  <span className="block text-sm font-medium">{item.title}</span>
                  <span className="block max-w-sm text-sm leading-relaxed text-primary-foreground/70">
                    {item.description}
                  </span>
                </span>
              </li>
            ))}
          </ul>
        </div>

        <p className="relative flex items-center gap-2 text-xs text-primary-foreground/60">
          <CheckCircle2 className="size-3.5" aria-hidden="true" />
          {siteConfig.name} · HIPAA-aware architecture patterns
        </p>
      </section>

      <section className="relative flex flex-col">
        <div className="flex items-center justify-between gap-3 px-4 pt-4 sm:px-8">
          <div className="lg:hidden">
            <Logo />
          </div>
          <div className="ml-auto flex items-center gap-2">
            <ThemeToggle />
          </div>
        </div>

        <div
          id="main"
          className="flex flex-1 items-center justify-center px-4 py-8 sm:px-8"
        >
          <div className="w-full max-w-md">{children}</div>
        </div>

        <footer className="px-4 pb-6 text-center text-xs text-muted-foreground sm:px-8">
          © {new Date().getFullYear()} {siteConfig.name} ·{" "}
          <Link
            href="/"
            className="underline-offset-4 outline-none hover:underline focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            Back to site
          </Link>
        </footer>
      </section>
    </div>
  );
}
