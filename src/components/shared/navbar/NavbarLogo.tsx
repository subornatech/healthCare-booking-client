import { Logo } from "@/components/design/logo";

/**
 * Navbar brand lockup: medical cross + heartbeat tile, CareSync wordmark and
 * the tagline "Your Health. Our Priority."
 *
 * The tagline hides only in the 1024–1279px band where the desktop nav needs
 * every pixel; it returns at `xl` and stays visible on mobile/tablet.
 */
export function NavbarLogo({ className }: { className?: string }) {
  return (
    <Logo
      showTagline
      taglineClassName="lg:hidden xl:block"
      className={className}
    />
  );
}
