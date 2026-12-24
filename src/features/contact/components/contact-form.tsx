"use client";

import { useState } from "react";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { FormField } from "@/components/design/form-field";
import { FormAlert } from "@/components/design/form-alert";
import { contactSchema, type ContactValues } from "@/features/contact/schemas/contact.schema";
import { contactService } from "@/features/contact/api/contact.service";
import { useZodForm } from "@/lib/form/use-zod-form";
import { useToast } from "@/hooks/use-toast";
import type { SupportTicketResult } from "@/types/domain";

const emptyValues: ContactValues = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

/**
 * Contact support form.
 *
 * Validates with Zod (same rules as the API), submits to
 * `POST /support-tickets`, and shows the generated ticket reference on
 * success. Errors keep the user's draft intact for another attempt.
 */
export function ContactForm() {
  const toast = useToast();
  const [serverError, setServerError] = useState<unknown>(null);
  const [submitting, setSubmitting] = useState(false);
  const [ticket, setTicket] = useState<SupportTicketResult | null>(null);

  const form = useZodForm(contactSchema, {
    defaultValues: emptyValues,
  });

  async function onSubmit(values: ContactValues) {
    setServerError(null);
    setSubmitting(true);

    try {
      const result = await contactService.createTicket(values);
      setTicket(result);
      form.reset(emptyValues);
      toast.success("Support request submitted", {
        description: result.reference
          ? `Your reference is ${result.reference}.`
          : "Our team will reply by email.",
      });
    } catch (error) {
      setServerError(error);
      toast.error(error);
    } finally {
      setSubmitting(false);
    }
  }

  if (ticket) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="flex flex-col items-start gap-4 rounded-xl border border-success/30 bg-success/5 p-6"
      >
        <span className="flex size-11 items-center justify-center rounded-full bg-success/15 text-success">
          <CheckCircle2 className="size-5" aria-hidden="true" />
        </span>
        <div className="space-y-1.5">
          <h2 className="font-heading text-lg font-semibold">
            We received your message
          </h2>
          <p className="text-sm leading-relaxed text-muted-foreground">
            Thank you, {ticket.name}. Our support team will reply to{" "}
            <span className="font-medium text-foreground">{ticket.email}</span>{" "}
            within one business day.
          </p>
        </div>
        {ticket.reference && (
          <div className="rounded-lg border bg-card px-4 py-3">
            <p className="text-xs font-medium text-muted-foreground">
              Ticket reference
            </p>
            <p className="font-mono text-base font-semibold tracking-wide">
              {ticket.reference}
            </p>
          </div>
        )}
        <Button
          type="button"
          variant="outline"
          onClick={() => {
            setTicket(null);
            setServerError(null);
          }}
        >
          Submit another request
        </Button>
      </div>
    );
  }

  const errors = form.formState.errors;

  return (
    <form
      noValidate
      onSubmit={form.handleSubmit(onSubmit)}
      className="space-y-5"
      aria-label="Contact support"
    >
      <div className="space-y-1">
        <h2 className="font-heading text-xl font-semibold tracking-tight">
          Send us a message
        </h2>
        <p className="text-sm text-muted-foreground">
          Fill in the form and we will create a support ticket for you.
        </p>
      </div>

      <FormAlert error={serverError} />

      <div className="grid gap-5 sm:grid-cols-2">
        <FormField
          label="Name"
          name="name"
          required
          error={errors.name?.message}
        >
          {(field) => (
            <Input
              {...form.register("name")}
              {...field}
              type="text"
              autoComplete="name"
              placeholder="Your full name"
              className="h-9"
              disabled={submitting}
            />
          )}
        </FormField>

        <FormField
          label="Email"
          name="email"
          required
          error={errors.email?.message}
        >
          {(field) => (
            <Input
              {...form.register("email")}
              {...field}
              type="email"
              autoComplete="email"
              inputMode="email"
              placeholder="you@example.com"
              className="h-9"
              disabled={submitting}
            />
          )}
        </FormField>
      </div>

      <FormField
        label="Subject"
        name="subject"
        required
        error={errors.subject?.message}
      >
        {(field) => (
          <Input
            {...form.register("subject")}
            {...field}
            type="text"
            placeholder="How can we help?"
            className="h-9"
            disabled={submitting}
          />
        )}
      </FormField>

      <FormField
        label="Message"
        name="message"
        required
        description="At least 10 characters. Do not include passwords or full payment card details."
        error={errors.message?.message}
      >
        {(field) => (
          <Textarea
            {...form.register("message")}
            {...field}
            rows={5}
            placeholder="Tell us what happened and include your appointment reference if you have one."
            disabled={submitting}
          />
        )}
      </FormField>

      <Button
        type="submit"
        size="lg"
        disabled={submitting || form.formState.isSubmitting}
      >
        {submitting ? (
          <Loader2 className="animate-spin" aria-hidden="true" />
        ) : (
          <Send aria-hidden="true" />
        )}
        {submitting ? "Sending…" : "Send message"}
      </Button>
    </form>
  );
}
