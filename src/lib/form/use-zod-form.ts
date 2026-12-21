"use client";

import { useForm, type UseFormProps, type UseFormReturn } from "react-hook-form";
import * as z from "zod";
import {
  createFormResolver,
  type ZodFormSchema,
  type ZodFormValues,
} from "@/lib/form/zod-schema";

type UseZodFormOptions<TSchema extends ZodFormSchema> = Omit<
  UseFormProps<z.input<TSchema>, unknown, z.output<TSchema>>,
  "resolver"
> & {
  /** Disable native browser validation bubbles; Zod errors are shown instead. */
  disableBrowserValidation?: boolean;
};

export type ZodFormReturn<TSchema extends ZodFormSchema> = UseFormReturn<
  z.input<TSchema>,
  unknown,
  z.output<TSchema>
>;

/**
 * Typed React Hook Form instance backed by a Zod schema.
 *
 * Usage:
 *   const form = useZodForm(loginSchema, { defaultValues: { ... } });
 *   <form onSubmit={form.handleSubmit(onSubmit)} />
 */
export function useZodForm<TSchema extends ZodFormSchema>(
  schema: TSchema,
  options: UseZodFormOptions<TSchema> = {},
) {
  const { disableBrowserValidation = true, ...formOptions } = options;

  return useForm<z.input<TSchema>, unknown, z.output<TSchema>>({
    ...formOptions,
    resolver: createFormResolver(schema),
    mode: formOptions.mode ?? "onBlur",
    reValidateMode: formOptions.reValidateMode ?? "onChange",
    shouldFocusError: formOptions.shouldFocusError ?? true,
    criteriaMode: formOptions.criteriaMode ?? "all",
    // Zod is the single source of truth for validation messages; native
    // bubbles would double-report in some browsers.
    noValidate: disableBrowserValidation,
  } as UseFormProps<z.input<TSchema>, unknown, z.output<TSchema>>);
}

export type { ZodFormValues };
