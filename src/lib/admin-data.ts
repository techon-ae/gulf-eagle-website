import "server-only";
import { requireAdmin } from "@/lib/auth-guard";
import { connectDb, isDbConfigured } from "@/lib/db/mongoose";
import type { ImageInput, JobFormInput, ProjectFormInput } from "@/lib/validation/admin";

/** Every admin page calls this: checks the session (again) and opens the DB. Returns false if no DB is configured. */
export async function adminReady(): Promise<boolean> {
  await requireAdmin();
  if (!isDbConfigured()) return false;
  await connectDb();
  return true;
}

type RawImg = { key?: string | null; url?: string | null; publicId?: string | null; alt?: string | null; width?: number | null; height?: number | null };
const img = (i?: RawImg | null): ImageInput | null =>
  i && (i.key || i.url)
    ? {
        key: i.key ?? undefined,
        url: i.url ?? undefined,
        publicId: i.publicId ?? undefined,
        alt: i.alt ?? "",
        width: i.width ?? undefined,
        height: i.height ?? undefined,
      }
    : null;

const str = (v: unknown) => (typeof v === "string" ? v : "");
const numOrEmpty = (v: unknown) => (typeof v === "number" ? v : "");

/** Raw Mongo project to the admin form shape (keeps Cloudinary publicIds). */
export function projectToForm(d: Record<string, unknown>): ProjectFormInput {
  return {
    title: str(d.title),
    slug: str(d.slug),
    status: (d.status as ProjectFormInput["status"]) ?? "completed",
    category: (d.category as ProjectFormInput["category"]) ?? "civil",
    client: str(d.client),
    consultant: str(d.consultant),
    location: str(d.location),
    startYear: numOrEmpty(d.startYear),
    endYear: numOrEmpty(d.endYear),
    valueAed: numOrEmpty(d.valueAed),
    projectNo: str(d.projectNo),
    shortDescription: str(d.shortDescription),
    details: str(d.details),
    cover: img(d.cover as RawImg),
    gallery: ((d.gallery as RawImg[]) ?? []).map(img).filter((x): x is ImageInput => Boolean(x)),
    featured: Boolean(d.featured),
    published: d.published !== false,
    seoTitle: str(d.seoTitle),
    seoDescription: str(d.seoDescription),
  };
}

export function jobToForm(d: Record<string, unknown>): JobFormInput {
  return {
    title: str(d.title),
    slug: str(d.slug),
    department: str(d.department),
    location: str(d.location),
    jobType: (d.jobType as JobFormInput["jobType"]) ?? "full-time",
    experience: str(d.experience),
    description: str(d.description),
    requirements: ((d.requirements as string[]) ?? []).join("\n"),
    benefits: ((d.benefits as string[]) ?? []).join("\n"),
    lastDate: d.lastDate instanceof Date ? d.lastDate.toISOString().slice(0, 10) : "",
    status: d.status === "closed" ? "closed" : "open",
    seoTitle: str(d.seoTitle),
    seoDescription: str(d.seoDescription),
  };
}

export const fmtDate = (d: unknown) =>
  d instanceof Date ? d.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric", timeZone: "Asia/Dubai" }) : "";
