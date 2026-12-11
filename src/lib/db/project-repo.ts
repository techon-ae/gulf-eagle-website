import "server-only";
import type { Project, ProjectCategory, ProjectImage, ProjectStatus } from "@/lib/projects-shared";
import { connectDb } from "./mongoose";
import { ProjectModel } from "./models";

type Img = { key?: string | null; url?: string | null; alt?: string | null; width?: number | null; height?: number | null };

const toImage = (i?: Img | null): ProjectImage | undefined =>
  i && (i.key || i.url)
    ? {
        key: i.key ?? undefined,
        url: i.url ?? undefined,
        alt: i.alt ?? "",
        width: i.width ?? undefined,
        height: i.height ?? undefined,
      }
    : undefined;

/** Maps a lean Mongo document to the public Project shape. */
export function toProject(d: Record<string, unknown> & { _id: unknown }): Project {
  const n = (v: unknown) => (typeof v === "number" ? v : undefined);
  const s = (v: unknown) => (typeof v === "string" && v ? v : undefined);
  return {
    id: String(d._id),
    title: String(d.title),
    slug: String(d.slug),
    status: d.status as ProjectStatus,
    category: d.category as ProjectCategory,
    client: s(d.client),
    consultant: s(d.consultant),
    location: s(d.location),
    startYear: n(d.startYear),
    endYear: n(d.endYear),
    valueAed: n(d.valueAed),
    projectNo: s(d.projectNo),
    shortDescription: String(d.shortDescription ?? ""),
    details: s(d.details),
    cover: toImage(d.cover as Img),
    gallery: ((d.gallery as Img[]) ?? []).map(toImage).filter((x): x is ProjectImage => Boolean(x)),
    featured: Boolean(d.featured),
    published: Boolean(d.published),
    seoTitle: s(d.seoTitle),
    seoDescription: s(d.seoDescription),
    updatedAt: (d.updatedAt instanceof Date ? d.updatedAt : new Date()).toISOString(),
  };
}

export async function listProjectsFromDb(): Promise<Project[]> {
  await connectDb();
  const docs = await ProjectModel.find({}).lean();
  return docs.map((d) => toProject(d as unknown as Record<string, unknown> & { _id: unknown }));
}
