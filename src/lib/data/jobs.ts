import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import type { Job } from "@/lib/careers-shared";

/** Job data access. Cached with the "jobs" tag; admin writes call updateTag("jobs"). */
async function loadAll(): Promise<Job[]> {
  if (!process.env.MONGODB_URI) return []; // no seed jobs: GEC has not supplied openings
  const { listJobsFromDb } = await import("@/lib/db/job-repo");
  return listJobsFromDb();
}

export async function getOpenJobs(): Promise<Job[]> {
  "use cache";
  cacheLife("max");
  cacheTag("jobs");
  return (await loadAll())
    .filter((j) => j.status === "open")
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export async function getJobBySlug(slug: string): Promise<Job | null> {
  "use cache";
  cacheLife("max");
  cacheTag("jobs", `job:${slug}`);
  return (await loadAll()).find((j) => j.slug === slug) ?? null;
}
