import { z } from "zod";

export const quickInquirySchema = z.object({
  name: z.string().trim().min(1).max(120),
  email: z.string().trim().min(1).email(),
  message: z.string().trim().min(3).max(2000),
});

export type QuickInquiryInput = z.infer<typeof quickInquirySchema>;

export const contactFormSchema = z.object({
  name: z.string().trim().min(1).max(120),
  email: z.string().trim().min(1).email(),
  phone: z.string().trim().max(40).optional().or(z.literal("")),
  message: z.string().trim().min(10).max(2000),
});

export type ContactFormInput = z.infer<typeof contactFormSchema>;
