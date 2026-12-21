"use client";

import { Component, Suspense, type ErrorInfo, type ReactNode } from "react";
import { ErrorState } from "@/components/design/states";
import { LoadingState } from "@/components/design/loading-states";

type ErrorBoundaryProps = {
  children: ReactNode;
  /** Human-readable message shown when a child throws. */
  message?: string;
  onRetry?: () => void;
  fallback?: ReactNode;
};

type ErrorBoundaryState = {
  error: Error | null;
};

/**
 * Minimal client error boundary.
 *
 * Wrap risky subtrees (charts, editors, widgets) so a single failure degrades
 * to a friendly message instead of blanking the page.
 */
export class ErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { error: null };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { error };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    // Forward to the browser console; production logging can be attached here.
    console.error("CareSync UI error:", error, info.componentStack);
  }

  private handleRetry = () => {
    this.setState({ error: null });
    this.props.onRetry?.();
  };

  render() {
    const { error } = this.state;

    if (error) {
      if (this.props.fallback) return this.props.fallback;

      return (
        <ErrorState
          description={this.props.message ?? error.message}
          onRetry={this.handleRetry}
        />
      );
    }

    return this.props.children;
  }
}

type AsyncBoundaryProps = {
  children: ReactNode;
  /** Suspense fallback while a lazy chunk or pending query resolves. */
  pending?: ReactNode;
  message?: string;
  onRetry?: () => void;
};

/**
 * Combines `Suspense` and an error boundary — the standard wrapper for any
 * async client data.
 */
export function AsyncBoundary({
  children,
  pending,
  message = "We could not load this content.",
  onRetry,
}: AsyncBoundaryProps) {
  return (
    <ErrorBoundary message={message} onRetry={onRetry}>
      <Suspense fallback={pending ?? <LoadingState />}>{children}</Suspense>
    </ErrorBoundary>
  );
}
