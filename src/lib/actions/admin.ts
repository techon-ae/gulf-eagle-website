"use server";

import { updateTag } from "next/cache";
import { signIn, signOut } from "@/auth";
import { assertAdmin } from "@/lib/auth-guard";
import { connectDb } from "@/lib/db/mongoose";
import { ApplicationModel, InquiryModel, JobModel, ProjectModel, SettingModel } from "@/lib/db/models";
import { isEmptyHtml, sanitizeRichText } from "@/lib/sanitize";
import { SETTING_KEYS, type ServiceOverride } from "@/lib/settings-shared";
import { deleteStoredImage, storeImage, storePdf } from "@/lib/storage";
import {
  applicationStatusSchema,
  inquiryStatusSchema,
  jobFormSchema,
  projectFormSchema,
  serviceOverrideSchema,
  slugify,
  statsSchema,
  type ImageInput,
  type JobFormInput,
  type ProjectFormInput,
} from "@/lib/validation/admin";

export type ActionResult<T = undefined> =
  | { ok: true; data?: T }
  | { ok: false; error: string; fieldErrors?: Record<string, string> };

const fail = (error: string, fieldErrors?: Record<string, string>): ActionResult<never> => ({
  ok: false,
  error,
  fieldErrors,
});

function zodFieldErrors(issues: { path: PropertyKey[]; message: string }[]) {
  const out: Record<string, string> = {};
  for (const i of issues) out[String(i.path[0] ?? "form")] ??= i.message;
  return out;
}

async function uniqueSlug(model: typeof ProjectModel | typeof JobModel, base: string, excludeId?: string) {
  let slug = base || "item";
  for (let n = 2; ; n++) {
    const exists = await (model as typeof ProjectModel).exists({ slug, ...(excludeId ? { _id: { $ne: excludeId } } : {}) });
    if (!exists) return slug;
    slug = `${base}-${n}`;
  }
}

/* ---------------- Auth ---------------- */

export type LoginState = { error: string; email: string } | null;

export async function loginAction(_prev: LoginState, formData: FormData): Promise<LoginState> {
  try {
    await signIn("credentials", {
      email: formData.get("email"),
      password: formData.get("password"),
      redirectTo: "/admin",
    });
    return null;
  } catch (err) {
    // signIn throws a redirect on success; re-throw it so Next.js performs it.
    if (err && typeof err === "object" && "digest" in err && String(err.digest).startsWith("NEXT_REDIRECT")) throw err;
    // Return the email so the field is refilled (React resets the form after an action).
    return { error: "Invalid email or password.", email: String(formData.get("email") ?? "").slice(0, 200) };
  }
}

export async function logoutAction() {
  await signOut({ redirectTo: "/admin/login" });
}

/* ---------------- Uploads ---------------- */

export async function uploadImageAction(formData: FormData): Promise<ActionResult<ImageInput>> {
  await assertAdmin();
  const file = formData.get("file");
  if (!(file instanceof File)) return fail("No file received.");
  try {
    const img = await storeImage(file, "projects");
    return { ok: true, data: { url: img.url, publicId: img.publicId, width: img.width, height: img.height, alt: "" } };
  } catch (e) {
    return fail(e instanceof Error ? e.message : "Upload failed.");
  }
}

/* ---------------- Projects ---------------- */

export async function saveProjectAction(id: string | null, input: ProjectFormInput): Promise<ActionResult<{ id: string }>> {
  await assertAdmin();
  const parsed = projectFormSchema.safeParse(input);
  if (!parsed.success) return fail("Please fix the highlighted fields.", zodFieldErrors(parsed.error.issues));
  const v = parsed.data;
  await connectDb();

  const slug = await uniqueSlug(ProjectModel, slugify(v.slug || v.title), id ?? undefined);
  const num = (x: unknown) => (x === "" || x === undefined ? undefined : Number(x));
  const doc = {
    title: v.title,
    slug,
    status: v.status,
    category: v.category,
    client: v.client || undefined,
    consultant: v.consultant || undefined,
    location: v.location || undefined,
    startYear: num(v.startYear),
    endYear: num(v.endYear),
    valueAed: num(v.valueAed),
    projectNo: v.projectNo || undefined,
    shortDescription: v.shortDescription,
    details: v.details && !isEmptyHtml(v.details) ? sanitizeRichText(v.details) : undefined,
    cover: v.cover ?? undefined,
    gallery: v.gallery,
    featured: v.featured,
    published: v.published,
    seoTitle: v.seoTitle || undefined,
    seoDescription: v.seoDescription || undefined,
  };

  let savedId = id;
  if (id) {
    const prev = await ProjectModel.findById(id).lean();
    if (!prev) return fail("Project not found.");
    await ProjectModel.updateOne({ _id: id }, { $set: doc, ...(doc.cover ? {} : { $unset: { cover: 1 } }) });
    // Remove uploads that are no longer used.
    const keep = new Set([doc.cover?.publicId, ...doc.gallery.map((g) => g.publicId)].filter(Boolean));
    const old = [prev.cover?.publicId, ...(prev.gallery ?? []).map((g) => g.publicId)].filter(Boolean) as string[];
    await Promise.all(old.filter((p) => !keep.has(p)).map(deleteStoredImage));
  } else {
    const created = await ProjectModel.create(doc);
    savedId = String(created._id);
  }
  updateTag("projects");
  return { ok: true, data: { id: savedId! } };
}

export async function deleteProjectAction(id: string): Promise<ActionResult> {
  await assertAdmin();
  await connectDb();
  const prev = await ProjectModel.findByIdAndDelete(id).lean();
  if (prev) {
    const ids = [prev.cover?.publicId, ...(prev.gallery ?? []).map((g) => g.publicId)].filter(Boolean) as string[];
    await Promise.all(ids.map(deleteStoredImage));
  }
  updateTag("projects");
  return { ok: true };
}

/* ---------------- Jobs ---------------- */

const toLines = (s?: string) =>
  (s ?? "")
    .split("\n")
    .map((l) => l.replace(/^[-*•]\s*/, "").trim())
    .filter(Boolean);

export async function saveJobAction(id: string | null, input: JobFormInput): Promise<ActionResult<{ id: string }>> {
  await assertAdmin();
  const parsed = jobFormSchema.safeParse(input);
  if (!parsed.success) return fail("Please fix the highlighted fields.", zodFieldErrors(parsed.error.issues));
  const v = parsed.data;
  if (isEmptyHtml(v.description)) return fail("Please fix the highlighted fields.", { description: "Description is required" });
  await connectDb();
  const slug = await uniqueSlug(JobModel, slugify(v.slug || v.title), id ?? undefined);
  const doc = {
    title: v.title,
    slug,
    department: v.department,
    location: v.location,
    jobType: v.jobType,
    experience: v.experience,
    description: sanitizeRichText(v.description),
    requirements: toLines(v.requirements),
    benefits: toLines(v.benefits),
    lastDate: v.lastDate ? new Date(v.lastDate) : undefined,
    status: v.status,
    seoTitle: v.seoTitle || undefined,
    seoDescription: v.seoDescription || undefined,
  };
  let savedId = id;
  if (id) {
    const r = await JobModel.updateOne({ _id: id }, { $set: doc, ...(doc.lastDate ? {} : { $unset: { lastDate: 1 } }) });
    if (!r.matchedCount) return fail("Job not found.");
  } else {
    savedId = String((await JobModel.create(doc))._id);
  }
  updateTag("jobs");
  return { ok: true, data: { id: savedId! } };
}

export async function deleteJobAction(id: string): Promise<ActionResult> {
  await assertAdmin();
  await connectDb();
  await JobModel.deleteOne({ _id: id });
  updateTag("jobs");
  return { ok: true };
}

/* ---------------- Applications & inquiries ---------------- */

export async function setApplicationStatusAction(id: string, status: string): Promise<ActionResult> {
  await assertAdmin();
  const s = applicationStatusSchema.safeParse(status);
  if (!s.success) return fail("Invalid status.");
  await connectDb();
  await ApplicationModel.updateOne({ _id: id }, { $set: { status: s.data } });
  return { ok: true };
}

export async function deleteApplicationAction(id: string): Promise<ActionResult> {
  await assertAdmin();
  await connectDb();
  await ApplicationModel.deleteOne({ _id: id });
  return { ok: true };
}

export async function setInquiryStatusAction(id: string, status: string): Promise<ActionResult> {
  await assertAdmin();
  const s = inquiryStatusSchema.safeParse(status);
  if (!s.success) return fail("Invalid status.");
  await connectDb();
  await InquiryModel.updateOne({ _id: id }, { $set: { status: s.data } });
  return { ok: true };
}

export async function deleteInquiryAction(id: string): Promise<ActionResult> {
  await assertAdmin();
  await connectDb();
  await InquiryModel.deleteOne({ _id: id });
  return { ok: true };
}

/* ---------------- Settings ---------------- */

async function putSetting(key: string, value: unknown) {
  await connectDb();
  await SettingModel.updateOne({ key }, { $set: { value } }, { upsert: true });
  updateTag("settings");
}

export async function saveStatsAction(stats: unknown): Promise<ActionResult> {
  await assertAdmin();
  const s = statsSchema.safeParse(stats);
  if (!s.success) return fail("Each stat needs a value (max 12 characters) and a label (2-40 characters).");
  await putSetting(SETTING_KEYS.stats, s.data);
  return { ok: true };
}

export async function saveServicesAction(items: unknown[]): Promise<ActionResult> {
  await assertAdmin();
  const out: Record<string, ServiceOverride> = {};
  for (const raw of items) {
    const s = serviceOverrideSchema.safeParse(raw);
    if (!s.success) return fail("Service text is too long.");
    out[s.data.slug] = {
      short: s.data.short || undefined,
      intro: s.data.intro
        .split(/\n\s*\n/)
        .map((p) => p.trim())
        .filter(Boolean),
    };
  }
  await putSetting(SETTING_KEYS.services, out);
  return { ok: true };
}

export async function uploadBrochureAction(formData: FormData): Promise<ActionResult> {
  await assertAdmin();
  const file = formData.get("file");
  if (!(file instanceof File)) return fail("No file received.");
  try {
    const { url, size } = await storePdf(file, "gec-brochure");
    await putSetting(SETTING_KEYS.brochure, {
      href: url,
      size: `${(size / 1024 / 1024).toFixed(1)} MB`,
      updatedAt: new Date().toISOString(),
    });
    return { ok: true };
  } catch (e) {
    return fail(e instanceof Error ? e.message : "Upload failed.");
  }
}

export async function resetBrochureAction(): Promise<ActionResult> {
  await assertAdmin();
  await connectDb();
  await SettingModel.deleteOne({ key: SETTING_KEYS.brochure });
  updateTag("settings");
  return { ok: true };
}
