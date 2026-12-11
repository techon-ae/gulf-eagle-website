import "server-only";
import type { ApplicationInput } from "@/lib/validation/application";
import { connectDb } from "./mongoose";
import { ApplicationModel, JobModel } from "./models";

export async function saveApplication(
  input: ApplicationInput & { cv: { bytes: Buffer; fileName: string; mimeType: string } },
): Promise<void> {
  await connectDb();
  const job = await JobModel.findOne({ slug: input.jobSlug }).select("title").lean();
  await ApplicationModel.create({
    jobSlug: input.jobSlug,
    jobTitle: job?.title ?? (input.jobSlug === "general-application" ? "General application" : input.jobSlug),
    name: input.name,
    email: input.email,
    phone: input.phone,
    experience: input.experience || undefined,
    coverNote: input.coverNote || undefined,
    cv: { data: input.cv.bytes, fileName: input.cv.fileName, mimeType: input.cv.mimeType, size: input.cv.bytes.length },
  });
}
