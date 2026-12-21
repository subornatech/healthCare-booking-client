import Link from "next/link";
import { Logo } from "@/components/design/logo";
import { siteConfig } from "@/config/site";
import { publicNavigation } from "@/config/navigation";
import { env } from "@/config/env";

const productLinks = publicNavigation;
const legalLinks = [
  { label: "Privacy", href: siteConfig.links.privacy },
  { label: "Terms", href: siteConfig.links.terms },
];

/**
 * Public footer. Server Component — no interactivity required.
 */
export function PublicFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t bg-muted/30">
      <div className="page-container flex flex-col gap-10 py-12">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-3">
            <Logo />
            <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
              {siteConfig.description}
            </p>
          </div>

          <nav aria-label="Product" className="space-y-3">
            <h2 className="text-sm font-semibold">Product</h2>
            <ul className="space-y-2 text-sm text-muted-foreground">
              {productLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Account" className="space-y-3">
            <h2 className="text-sm font-semibold">Account</h2>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link
                  href="/login"
                  className="outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50"
                >
                  Sign in
                </Link>
              </li>
              <li>
                <Link
                  href="/register"
                  className="outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50"
                >
                  Create account
                </Link>
              </li>
              <li>
                <Link
                  href="/forgot-password"
                  className="outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50"
                >
                  Reset password
                </Link>
              </li>
            </ul>
          </nav>

          <div className="space-y-3">
            <h2 className="text-sm font-semibold">Support</h2>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <a
                  href={siteConfig.links.support}
                  className="outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50"
                >
                  Contact support
                </a>
              </li>
              {legalLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-2 border-t pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {siteConfig.name}. All rights reserved.
          </p>
          <p>
            API status:{" "}
            <span className="text-success">operational</span> ·{" "}
            <a
              href={env.apiBaseUrl}
              className="outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              {env.apiBaseUrl}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
