"use client";

import { useActionState } from "react";
import { useTranslations } from "next-intl";
import { submitQuickInquiry } from "@/actions/contact";
import { initialFormState } from "@/lib/form-state";
import { company } from "@/content/company";
import { FormField } from "@/components/forms/form-field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

export function QuickInquiryForm() {
  const t = useTranslations("home.quickInquiry");
  const tForm = useTranslations("form");
  const [state, formAction, isPending] = useActionState(
    submitQuickInquiry,
    initialFormState
  );

  if (state.status === "success") {
    return (
      <p className="rounded-lg border border-success/30 bg-white p-6 text-center font-medium text-success">
        {tForm("success")}
      </p>
    );
  }

  if (state.status === "not_configured") {
    return (
      <p className="rounded-lg border border-ink-200 bg-white p-6 text-center text-ink-700">
        {tForm("notConfigured")}{" "}
        <a href={`mailto:${company.email}`} className="font-semibold text-accent-600">
          {company.email}
        </a>
        .
      </p>
    );
  }

  return (
    <form action={formAction} className="mx-auto grid max-w-xl gap-4 sm:grid-cols-2">
      <FormField id="quick-name" label={tForm("name")} error={state.fieldErrors?.name}>
        <Input id="quick-name" name="name" type="text" required />
      </FormField>
      <FormField id="quick-email" label={tForm("email")} error={state.fieldErrors?.email}>
        <Input id="quick-email" name="email" type="email" required />
      </FormField>
      <FormField
        id="quick-message"
        label={tForm("quickMessage")}
        error={state.fieldErrors?.message}
        className="sm:col-span-2"
      >
        <Textarea
          id="quick-message"
          name="message"
          placeholder={tForm("quickMessagePlaceholder")}
          required
          rows={4}
        />
      </FormField>
      <div className="flex items-center justify-between sm:col-span-2">
        <p className="text-xs text-ink-500">{t("guarantee")}</p>
        <Button type="submit" disabled={isPending}>
          {isPending ? tForm("submitting") : tForm("submit")}
        </Button>
      </div>
      {state.status === "error" && (
        <p className="text-sm text-error sm:col-span-2">{tForm("error")}</p>
      )}
    </form>
  );
}
