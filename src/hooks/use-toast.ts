"use client";

import { toast } from "sonner";
import { getErrorMessage } from "@/lib/api/error";

type ToastOptions = {
  description?: string;
  action?: { label: string; onClick: () => void };
};

/**
 * Thin wrapper around sonner so feature code never imports the toast
 * implementation directly and error copy stays consistent.
 */
export function useToast() {
  return {
    success(message: string, options?: ToastOptions) {
      toast.success(message, options);
    },
    error(error: unknown, options?: ToastOptions) {
      toast.error(getErrorMessage(error), options);
    },
    info(message: string, options?: ToastOptions) {
      toast.info(message, options);
    },
    warning(message: string, options?: ToastOptions) {
      toast.warning(message, options);
    },
    promise<T>(
      promise: Promise<T>,
      labels: { loading: string; success: string | ((data: T) => string); error: string },
    ) {
      return toast.promise(promise, labels);
    },
    dismiss(toastId?: string | number) {
      toast.dismiss(toastId);
    },
  };
}
