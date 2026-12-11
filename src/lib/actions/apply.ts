"use server";

import { company } from "@/content/site";
import { escapeHtml, sendMail } from "@/lib/mail";
import { applicationSchema, checkCv } from "@/lib/validation/application";

export type ApplyResult = { ok: true } | { ok: false; error: string };

/**
 * Job application: validates fields and CV, stores the application and CV
 * (when MongoDB + file storage are configured) and emails HR with the CV attached.
 */
export async function submitApplication(formData: FormData): Promise<ApplyResult> {
  const parsed = applicationSchema.safeParse({
    jobSlug: formData.get("jobSlug") ?? "",
    name: formData.get("name") ?? "",
    email: formData.get("email") ?? "",
    phone: formData.get("phone") ?? "",
    experience: formData.get("experience") ?? "",
    coverNote: formData.get("coverNote") ?? "",
    consent: formData.get("consent") === "on" || formData.get("consent") === "true",
    company: formData.get("company") ?? "",
  });
  if (!parsed.success) return { ok: false, error: parsed.error.issues[0]?.message ?? "Please check the form." };
  const data = parsed.data;
  if (data.company) return { ok: true }; // honeypot

  const file = formData.get("cv");
  const cv = await checkCv(file);
  if (!cv.ok) return cv;
  const cvFile = file as File;
  const bytes = Buffer.from(await cvFile.arrayBuffer());
  const safeName = `${data.name.replace(/[^a-z0-9]+/gi, "-").slice(0, 40)}-cv.${cv.ext}`;

  let saved = false;
  if (process.env.MONGODB_URI) {
    const { saveApplication } = await import("@/lib/db/application-repo");
    await saveApplication({ ...data, cv: { bytes, fileName: safeName, mimeType: cvFile.type } });
    saved = true;
  }

  const mailed = await sendMail({
    to: process.env.CAREERS_MAIL_TO || process.env.MAIL_TO,
    subject: `Job application: ${data.jobSlug || "General"} - ${data.name}`,
    replyTo: data.email,
    html: `<p><strong>Position:</strong> ${escapeHtml(data.jobSlug || "General application")}<br>
<strong>Name:</strong> ${escapeHtml(data.name)}<br><strong>Email:</strong> ${escapeHtml(data.email)}<br>
<strong>Phone:</strong> ${escapeHtml(data.phone)}<br><strong>Experience:</strong> ${escapeHtml(data.experience || "-")}</p>
<p>${escapeHtml(data.coverNote || "").replace(/\n/g, "<br>")}</p>`,
    attachments: [{ filename: safeName, content: bytes.toString("base64") }],
  });

  if (!saved && !mailed) {
    return {
      ok: false,
      error: `Online applications are temporarily unavailable. Please email your CV to ${company.email}.`,
    };
  }
  return { ok: true };
}
