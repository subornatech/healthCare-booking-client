"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, MotionConfig } from "motion/react";
import {
  CalendarCheck,
  HeartPulse,
  Lock,
  MapPin,
  Search,
  ShieldCheck,
  Stethoscope,
  Video,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Container, Section } from "@/components/design/container";

const popularSpecialties = [
  "Cardiology",
  "Neurology",
  "Pediatrics",
  "Dermatology",
  "Orthopedics",
  "General Medicine",
];

const highlights = [
  {
    icon: ShieldCheck,
    title: "Verified doctor profiles",
    description: "Every listed specialist is reviewed and approved by our admin team.",
  },
  {
    icon: CalendarCheck,
    title: "Live slot availability",
    description: "Pick a time that works and confirm it without a phone call.",
  },
  {
    icon: Video,
    title: "Telehealth-ready visits",
    description: "Meet your doctor online or in person from one appointment timeline.",
  },
  {
    icon: Lock,
    title: "Secure server-verified checkout",
    description: "Payments are verified on the server before an appointment is confirmed.",
  },
];

/**
 * Animated homepage hero with specialty + city search.
 *
 * The search submits to `/doctors` using the same URL parameters the
 * directory reads, so results are shareable and survive a refresh.
 */
export function HomeHero() {
  const router = useRouter();
  const [specialty, setSpecialty] = useState("");
  const [city, setCity] = useState("");

  function handleSearch(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const params = new URLSearchParams();
    if (specialty.trim()) params.set("search", specialty.trim());
    if (city.trim()) params.set("city", city.trim());
    const query = params.toString();
    router.push(query ? `/doctors?${query}` : "/doctors");
  }

  return (
    <Section className="relative overflow-hidden border-b">
      <div
        aria-hidden="true"
        className="hero-grid pointer-events-none absolute inset-0 opacity-70"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 size-[26rem] rounded-full bg-[#14B8A6]/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-10 size-[24rem] rounded-full bg-[#0F766E]/15 blur-3xl"
      />

      <Container className="relative">
        <MotionConfig reducedMotion="user">
          <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-6"
            >
              <Badge
                variant="secondary"
                className="gap-2 border border-[#14B8A6]/25 bg-[#14B8A6]/10 px-3 py-1 text-[#0F766E] dark:text-[#14B8A6]"
              >
                <span aria-hidden="true" className="size-1.5 rounded-full bg-[#14B8A6]" />
                Verified doctors · Transparent fees · Secure booking
              </Badge>

              <h1 className="max-w-2xl font-heading text-4xl font-semibold tracking-tight text-balance sm:text-5xl lg:text-[3.4rem] lg:leading-[1.05]">
                Find the right doctor,{" "}
                <span className="text-gradient">book care in minutes.</span>
              </h1>

              <p className="max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                Search verified specialists by specialty and city, pick a slot
                that fits your schedule, and keep every visit in one secure
                care timeline.
              </p>

              <form
                onSubmit={handleSearch}
                aria-label="Search doctors"
                className="surface-raised grid gap-3 p-3 sm:grid-cols-[1.2fr_1fr_auto] sm:items-end sm:p-4"
              >
                <div className="space-y-1.5">
                  <Label htmlFor="hero-specialty" className="text-xs font-medium text-muted-foreground">
                    Specialty or doctor
                  </Label>
                  <div className="relative">
                    <Stethoscope
                      aria-hidden="true"
                      className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
                    />
                    <Input
                      id="hero-specialty"
                      type="search"
                      value={specialty}
                      onChange={(event) => setSpecialty(event.target.value)}
                      placeholder="Cardiology, Pediatrics…"
                      className="h-10 bg-card pl-9"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="hero-city" className="text-xs font-medium text-muted-foreground">
                    City
                  </Label>
                  <div className="relative">
                    <MapPin
                      aria-hidden="true"
                      className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
                    />
                    <Input
                      id="hero-city"
                      type="text"
                      value={city}
                      onChange={(event) => setCity(event.target.value)}
                      placeholder="e.g. Dhaka"
                      className="h-10 bg-card pl-9"
                    />
                  </div>
                </div>

                <Button type="submit" size="lg" className="h-10 px-5">
                  <Search aria-hidden="true" />
                  Find doctors
                </Button>
              </form>

              <div className="flex flex-wrap items-center gap-2 text-sm">
                <span className="text-muted-foreground">Popular:</span>
                {popularSpecialties.slice(0, 4).map((name) => (
                  <Link
                    key={name}
                    href={`/doctors?search=${encodeURIComponent(name)}`}
                    className="rounded-full border border-border/80 bg-card px-3 py-1 text-xs font-medium text-muted-foreground outline-none transition-colors hover:border-[#14B8A6]/40 hover:text-[#0F766E] focus-visible:ring-3 focus-visible:ring-ring/50 dark:hover:text-[#14B8A6]"
                  >
                    {name}
                  </Link>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="relative"
            >
              <div className="surface-raised relative overflow-hidden rounded-2xl p-6 sm:p-7">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-br from-[#0F766E]/12 via-[#14B8A6]/10 to-transparent"
                />
                <div className="relative flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="flex size-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#0F766E] to-[#14B8A6] text-white shadow-soft">
                      <HeartPulse className="size-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="font-heading text-sm font-semibold">
                        Care, coordinated end to end
                      </p>
                      <p className="text-xs text-muted-foreground">
                        One account for search, booking and follow-up
                      </p>
                    </div>
                  </div>
                </div>

                <svg
                  viewBox="0 0 340 48"
                  className="relative mt-5 h-10 w-full text-[#14B8A6]"
                  fill="none"
                  aria-hidden="true"
                >
                  <motion.path
                    d="M0 28h70l12-16 14 32 12-24 9 12 10-4h28l10-18 14 34 12-22 9 8h30l12-10 12 14 9-6h47"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    initial={{ pathLength: 0, opacity: 0.4 }}
                    animate={{ pathLength: 1, opacity: 1 }}
                    transition={{ duration: 1.4, delay: 0.35, ease: "easeInOut" }}
                  />
                </svg>

                <ul className="relative mt-5 grid gap-3 sm:grid-cols-2">
                  {highlights.map((item) => (
                    <li
                      key={item.title}
                      className="rounded-xl border border-border/70 bg-background/70 p-3.5"
                    >
                      <span className="flex size-8 items-center justify-center rounded-lg bg-[#0F766E]/10 text-[#0F766E] dark:text-[#14B8A6]">
                        <item.icon className="size-4" aria-hidden="true" />
                      </span>
                      <p className="mt-2.5 text-sm font-medium">{item.title}</p>
                      <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                        {item.description}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </div>
        </MotionConfig>
      </Container>
    </Section>
  );
}
