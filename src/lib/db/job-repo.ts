import "server-only";
import type { Job, JobType } from "@/lib/careers-shared";
import { connectDb } from "./mongoose";
import { JobModel } from "./models";

export function toJob(d: Record<string, unknown> & { _id: unknown }): Job {
  const date = (v: unknown) => (v instanceof Date ? v.toISOString() : undefined);
  const s = (v: unknown) => (typeof v === "string" && v ? v : undefined);
  return {
    id: String(d._id),
    title: String(d.title),
    slug: String(d.slug),
    department: String(d.department ?? ""),
    location: String(d.location ?? ""),
    jobType: d.jobType as JobType,
    experience: String(d.experience ?? ""),
    description: String(d.description ?? ""),
    requirements: (d.requirements as string[]) ?? [],
    benefits: (d.benefits as string[]) ?? [],
    lastDate: date(d.lastDate),
    status: d.status === "closed" ? "closed" : "open",
    seoTitle: s(d.seoTitle),
    seoDescription: s(d.seoDescription),
    createdAt: date(d.createdAt) ?? new Date(0).toISOString(),
    updatedAt: date(d.updatedAt) ?? new Date(0).toISOString(),
  };
}

export async function listJobsFromDb(): Promise<Job[]> {
  await connectDb();
  const docs = await JobModel.find({}).lean();
  return docs.map((d) => toJob(d as unknown as Record<string, unknown> & { _id: unknown }));
}
