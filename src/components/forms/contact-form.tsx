"use client";

import { useActionState } from "react";
import { useTranslations } from "next-intl";
import { submitContactForm } from "@/actions/contact";
import { initialFormState } from "@/lib/form-state";
import { company } from "@/content/company";
import { FormField } from "./form-field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

export function ContactForm() {
  const tForm = useTranslations("form");
  const [state, formAction, isPending] = useActionState(
    submitContactForm,
    initialFormState
  );

  if (state.status === "success") {
    return (
      <p className="rounded-lg border border-success/30 bg-ink-100 p-6 text-center font-medium text-success">
        {tForm("success")}
      </p>
    );
  }

  if (state.status === "not_configured") {
    return (
      <p className="rounded-lg border border-ink-200 bg-ink-100 p-6 text-center text-ink-700">
        {tForm("notConfigured")}{" "}
        <a href={`mailto:${company.email}`} className="font-semibold text-accent-600">
          {company.email}
        </a>
        .
      </p>
    );
  }

  return (
    <form action={formAction} className="grid gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <FormField id="name" label={tForm("name")} error={state.fieldErrors?.name}>
          <Input id="name" name="name" required />
        </FormField>
        <FormField id="email" label={tForm("email")} error={state.fieldErrors?.email}>
          <Input id="email" name="email" type="email" required />
        </FormField>
      </div>
      <FormField id="phone" label={tForm("phone")} error={state.fieldErrors?.phone}>
        <Input id="phone" name="phone" type="tel" />
      </FormField>
      <FormField id="message" label={tForm("message")} error={state.fieldErrors?.message}>
        <Textarea
          id="message"
          name="message"
          placeholder={tForm("messagePlaceholder")}
          required
        />
      </FormField>
      <Button type="submit" disabled={isPending} className="justify-self-start">
        {isPending ? tForm("submitting") : tForm("submit")}
      </Button>
      {state.status === "error" && (
        <p className="text-sm text-error">{tForm("error")}</p>
      )}
    </form>
  );
}
