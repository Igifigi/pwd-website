"use server";

import type { z } from "zod";
import { EmailNotConfiguredError, sendMail } from "@/lib/email";
import {
  contactFormSchema,
  quickInquirySchema,
} from "@/lib/validation/contact-schema";
import type { FormState } from "@/lib/form-state";

export async function submitQuickInquiry(
  _prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const parsed = quickInquirySchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    message: formData.get("message"),
  });

  if (!parsed.success) {
    return { status: "invalid", fieldErrors: flattenErrors(parsed.error) };
  }

  const { name, email, message } = parsed.data;
  return dispatch({
    subject: `Nowe zapytanie ofertowe od ${name}`,
    replyTo: email,
    text: `Imię i nazwisko: ${name}\nE-mail: ${email}\n\nWiadomość:\n${message}`,
  });
}

export async function submitContactForm(
  _prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const parsed = contactFormSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    phone: formData.get("phone"),
    message: formData.get("message"),
  });

  if (!parsed.success) {
    return { status: "invalid", fieldErrors: flattenErrors(parsed.error) };
  }

  const { name, email, phone, message } = parsed.data;
  return dispatch({
    subject: `Nowa wiadomość od ${name} — formularz kontaktowy`,
    replyTo: email,
    text: `Imię i nazwisko: ${name}\nE-mail: ${email}\nTelefon: ${
      phone || "—"
    }\n\nWiadomość:\n${message}`,
  });
}

async function dispatch(input: {
  subject: string;
  replyTo: string;
  text: string;
}): Promise<FormState> {
  try {
    await sendMail(input);
    return { status: "success" };
  } catch (error) {
    if (error instanceof EmailNotConfiguredError) {
      return { status: "not_configured" };
    }
    return { status: "error" };
  }
}

function flattenErrors(error: z.ZodError) {
  const fieldErrors: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0]);
    if (!fieldErrors[key]) fieldErrors[key] = issue.message;
  }
  return fieldErrors;
}
