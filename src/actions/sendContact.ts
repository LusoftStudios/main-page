"use server";

import { Resend } from "resend";
import { z } from "zod";
import { siteConfig } from "@/lib/site-config";

const contactSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().optional(),
  projectType: z.string().min(1),
  timeline: z.string().min(1),
  budget: z.string().optional(),
  message: z.string().min(10),
  website: z.string().max(0).optional(),
});

export type ContactResult = {
  success: boolean;
  error?: string;
};

export async function sendContact(
  data: z.infer<typeof contactSchema>,
): Promise<ContactResult> {
  const parsed = contactSchema.safeParse(data);

  if (!parsed.success) {
    return { success: false, error: "Invalid form data" };
  }

  if (parsed.data.website) {
    return { success: true };
  }

  const apiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL ?? siteConfig.email;

  if (!apiKey) {
    if (process.env.NODE_ENV === "development") {
      console.info("[Contact Form - Dev Mode]", parsed.data);
      return { success: true };
    }
    return {
      success: false,
      error: "Email service not configured. Set RESEND_API_KEY.",
    };
  }

  const resend = new Resend(apiKey);
  const { name, email, phone, projectType, timeline, budget, message } =
    parsed.data;

  try {
    const { error } = await resend.emails.send({
      from: `${siteConfig.name} <onboarding@resend.dev>`,
      to: toEmail,
      replyTo: email,
      subject: `New contact from ${name} — ${siteConfig.name}`,
      text: [
        `Name: ${name}`,
        `Email: ${email}`,
        phone ? `Phone: ${phone}` : null,
        `Project Type: ${projectType}`,
        `Timeline: ${timeline}`,
        budget ? `Budget: ${budget}` : null,
        "",
        "Message:",
        message,
      ]
        .filter(Boolean)
        .join("\n"),
    });

    if (error) {
      console.error("[Resend Error]", error);
      return { success: false, error: error.message };
    }

    return { success: true };
  } catch (err) {
    console.error("[Contact Form Error]", err);
    return { success: false, error: "Failed to send message" };
  }
}
