import { Resend } from "resend";
import { company } from "@/content/company";

export class EmailNotConfiguredError extends Error {
  constructor() {
    super("RESEND_API_KEY is not set");
    this.name = "EmailNotConfiguredError";
  }
}

type SendMailInput = {
  subject: string;
  replyTo: string;
  text: string;
};

export async function sendMail({ subject, replyTo, text }: SendMailInput) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    throw new EmailNotConfiguredError();
  }

  const resend = new Resend(apiKey);
  await resend.emails.send({
    from: "PWD Events <noreply@mail.pwd.events>",
    to: company.email,
    replyTo,
    subject,
    text,
  });
}
