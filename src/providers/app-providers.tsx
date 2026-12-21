"use client";

import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryProvider } from "@/providers/query-provider";
import { SessionProvider } from "@/features/auth/session/session-provider";
import { ThemeProvider } from "@/providers/theme-provider";
import { Toaster } from "@/providers/toaster";

/**
 * Application provider tree.
 *
 * Order matters:
 *  1. Theme  – class strategy must be resolved before paint
 *  2. Query  – data cache available to every consumer below
 *  3. Session– auth state shared by guards, navigation and user menu
 *  4. Toast  – host mounted once, globally
 *
 * Keep this tree client-side; layouts and pages remain Server Components.
 */
export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider>
      <QueryProvider>
        <SessionProvider>
          <TooltipProvider delayDuration={250}>
            {children}
            <Toaster />
          </TooltipProvider>
        </SessionProvider>
      </QueryProvider>
    </ThemeProvider>
  );
}
