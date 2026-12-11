import { z } from "zod";

export const CV_MAX_BYTES = 5 * 1024 * 1024; // 5 MB
export const CV_TYPES: Record<string, string> = {
  "application/pdf": "pdf",
  "application/msword": "doc",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document": "docx",
};
export const CV_ACCEPT = ".pdf,.doc,.docx";

/** Text fields of the job application (the CV file is validated separately on the server). */
export const applicationSchema = z.object({
  jobSlug: z.string().trim().max(120),
  name: z.string().trim().min(2, "Please enter your full name").max(100),
  email: z.email("Please enter a valid email address").max(200),
  phone: z
    .string()
    .trim()
    .min(7, "Please enter a phone number")
    .max(30)
    .regex(/^[+()\d\s-]+$/, "Use digits, spaces, + ( ) and - only"),
  experience: z.string().trim().max(60).optional().or(z.literal("")),
  coverNote: z.string().trim().max(3000).optional().or(z.literal("")),
  consent: z.literal(true, { error: "Please confirm so we can process your application" }),
  company: z.string().max(0).optional().or(z.literal("")),
});

export type ApplicationInput = z.infer<typeof applicationSchema>;

/** Checks size, declared type and file signature (magic bytes) of an uploaded CV. */
export async function checkCv(file: unknown): Promise<{ ok: true; ext: string } | { ok: false; error: string }> {
  if (!(file instanceof File) || file.size === 0) return { ok: false, error: "Please attach your CV." };
  if (file.size > CV_MAX_BYTES) return { ok: false, error: "Your CV must be 5 MB or smaller." };
  const ext = CV_TYPES[file.type];
  if (!ext) return { ok: false, error: "Your CV must be a PDF or Word document (.pdf, .doc, .docx)." };
  const head = new Uint8Array(await file.slice(0, 8).arrayBuffer());
  const hex = Array.from(head, (b) => b.toString(16).padStart(2, "0")).join("");
  const valid =
    (ext === "pdf" && hex.startsWith("25504446")) || // %PDF
    (ext === "docx" && hex.startsWith("504b0304")) || // ZIP container
    (ext === "doc" && hex.startsWith("d0cf11e0")); // OLE2
  return valid ? { ok: true, ext } : { ok: false, error: "This file does not look like a valid PDF or Word document." };
}
