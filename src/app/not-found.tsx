import type { Metadata } from "next";
import Link from "next/link";
import { Compass, Home, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/design/container";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: false },
};

/** Global 404 route. */
export default function NotFound() {
  return (
    <div className="flex min-h-dvh flex-col">
      <main
        id="main"
        className="flex flex-1 items-center justify-center px-4 py-16"
      >
        <Container className="flex flex-col items-center gap-6 text-center">
          <span className="flex size-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
            <Compass className="size-7" aria-hidden="true" />
          </span>

          <div className="space-y-2">
            <p className="font-heading text-6xl font-semibold tracking-tight text-gradient">
              404
            </p>
            <h1 className="font-heading text-2xl font-semibold tracking-tight">
              We could not find that page
            </h1>
            <p className="mx-auto max-w-md text-sm leading-relaxed text-muted-foreground">
              The link may be outdated, or the page may have moved. Try a fresh
              search or head back to the start.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-3">
            <Button asChild>
              <Link href="/">
                <Home aria-hidden="true" />
                Back to home
              </Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/dashboard">
                <Search aria-hidden="true" />
                Go to dashboard
              </Link>
            </Button>
          </div>
        </Container>
      </main>
    </div>
  );
}
