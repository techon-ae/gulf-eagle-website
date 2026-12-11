import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import seed from "@/content/projects.seed.json";
import { images, type ImageKey } from "@/lib/images.generated";
import type { Project, ProjectCategory, ProjectImage, ProjectStatus } from "@/lib/projects-shared";

/*
 * Project data access. Every public read goes through here and is cached with
 * the "projects" tag; admin writes call updateTag("projects").
 * Source: MongoDB when MONGODB_URI is set (wired in phase 5), otherwise the
 * seed file built from the brochure.
 */

type SeedRow = (typeof seed)[number];
const SEED_DATE = "2026-12-11T00:00:00.000Z";

const toImage = (key: string): ProjectImage => {
  const img = images[key as ImageKey];
  return img ? { key, alt: img.alt, width: img.width, height: img.height } : { key, alt: "" };
};

function fromSeed(row: SeedRow, i: number): Project {
  const r = row as SeedRow & Partial<Record<"client" | "consultant" | "location" | "projectNo", string>> &
    Partial<Record<"startYear" | "endYear" | "valueAed", number>> & { cover?: string };
  return {
    id: `seed-${i}`,
    title: r.title,
    slug: r.slug,
    status: r.status as ProjectStatus,
    category: r.category as ProjectCategory,
    client: r.client,
    consultant: r.consultant,
    location: r.location,
    startYear: r.startYear,
    endYear: r.endYear,
    valueAed: r.valueAed,
    projectNo: r.projectNo,
    shortDescription: r.shortDescription,
    cover: r.cover ? toImage(r.cover) : undefined,
    gallery: r.gallery.map(toImage),
    featured: r.featured,
    published: r.published,
    updatedAt: SEED_DATE,
  };
}

async function loadAll(): Promise<Project[]> {
  if (process.env.MONGODB_URI) {
    const { listProjectsFromDb } = await import("@/lib/db/project-repo");
    return listProjectsFromDb();
  }
  return seed.map(fromSeed);
}

const byRecent = (a: Project, b: Project) =>
  (b.endYear ?? b.startYear ?? 0) - (a.endYear ?? a.startYear ?? 0) || a.title.localeCompare(b.title);

export async function getPublishedProjects(): Promise<Project[]> {
  "use cache";
  cacheLife("max");
  cacheTag("projects");
  return (await loadAll()).filter((p) => p.published).sort(byRecent);
}

export async function getFeaturedProjects(limit = 6): Promise<Project[]> {
  "use cache";
  cacheLife("max");
  cacheTag("projects");
  return (await getPublishedProjects()).filter((p) => p.featured && p.cover).slice(0, limit);
}

export async function getProjectBySlug(slug: string): Promise<Project | null> {
  "use cache";
  cacheLife("max");
  cacheTag("projects", `project:${slug}`);
  return (await getPublishedProjects()).find((p) => p.slug === slug) ?? null;
}
