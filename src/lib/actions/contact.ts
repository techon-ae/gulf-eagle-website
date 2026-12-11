"use server";

import { contactSchema, type ContactInput } from "@/lib/validation/contact";
import { escapeHtml, sendMail } from "@/lib/mail";

export type ContactResult = { ok: true } | { ok: false; error: string };

/** Contact form: validates, stores the inquiry (when a DB is configured) and emails GEC. */
export async function submitContact(input: ContactInput): Promise<ContactResult> {
  const parsed = contactSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: "Please check the form and try again." };
  const data = parsed.data;
  if (data.company) return { ok: true }; // honeypot hit: pretend success

  let saved = false;
  if (process.env.MONGODB_URI) {
    const { saveInquiry } = await import("@/lib/db/inquiry-repo");
    await saveInquiry({ name: data.name, email: data.email, phone: data.phone || undefined, message: data.message });
    saved = true;
  }

  const mailed = await sendMail({
    subject: `Website inquiry from ${data.name}`,
    replyTo: data.email,
    html: `<p><strong>Name:</strong> ${escapeHtml(data.name)}<br><strong>Email:</strong> ${escapeHtml(
      data.email,
    )}<br><strong>Phone:</strong> ${escapeHtml(data.phone || "-")}</p><p>${escapeHtml(data.message).replace(
      /\n/g,
      "<br>",
    )}</p>`,
  });

  if (!saved && !mailed) {
    return {
      ok: false,
      error: "Our form is temporarily unavailable. Please call +971 2 449 1300 or email gecgulf@eim.ae.",
    };
  }
  return { ok: true };
}
