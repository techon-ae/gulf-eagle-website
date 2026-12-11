import { z } from "zod";
import { APPLICATION_STATUSES, JOB_TYPES } from "@/lib/careers-shared";
import { PROJECT_CATEGORIES, PROJECT_STATUSES } from "@/lib/projects-shared";

export const slugify = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);

const optText = (max: number) => z.string().trim().max(max).optional().or(z.literal(""));
const optYear = z.union([z.coerce.number().int().min(1990).max(2100), z.literal(""), z.undefined()]);

export const imageInputSchema = z.object({
  key: z.string().optional(),
  url: z.string().optional(),
  publicId: z.string().optional(),
  alt: z.string().trim().max(200),
  width: z.number().optional(),
  height: z.number().optional(),
});
export type ImageInput = z.infer<typeof imageInputSchema>;

export const projectFormSchema = z
  .object({
    title: z.string().trim().min(3, "Title is required").max(160),
    slug: z
      .string()
      .trim()
      .max(90)
      .regex(/^[a-z0-9-]*$/, "Use lowercase letters, numbers and hyphens")
      .optional()
      .or(z.literal("")),
    status: z.enum(PROJECT_STATUSES),
    category: z.enum(PROJECT_CATEGORIES),
    client: optText(120),
    consultant: optText(120),
    location: optText(120),
    startYear: optYear,
    endYear: optYear,
    valueAed: z.union([z.literal(""), z.undefined(), z.coerce.number().min(0)]),
    projectNo: optText(60),
    shortDescription: z.string().trim().min(10, "Add a short description (10+ characters)").max(300),
    details: z.string().max(50000).optional().or(z.literal("")),
    cover: imageInputSchema.nullable(),
    gallery: z.array(imageInputSchema).max(40),
    featured: z.boolean(),
    published: z.boolean(),
    seoTitle: optText(70),
    seoDescription: optText(170),
  })
  .refine((v) => !v.cover || v.cover.alt.length >= 5, {
    path: ["cover"],
    message: "Describe the cover image (alt text, 5+ characters)",
  })
  .refine((v) => v.gallery.every((g) => g.alt.length >= 5), {
    path: ["gallery"],
    message: "Every gallery image needs alt text (5+ characters)",
  })
  .refine((v) => !v.startYear || !v.endYear || Number(v.endYear) >= Number(v.startYear), {
    path: ["endYear"],
    message: "End year must be after start year",
  });
export type ProjectFormInput = z.input<typeof projectFormSchema>;

const lines = z.string().max(5000).optional().or(z.literal(""));
export const jobFormSchema = z.object({
  title: z.string().trim().min(3, "Job title is required").max(120),
  slug: z
    .string()
    .trim()
    .max(90)
    .regex(/^[a-z0-9-]*$/, "Use lowercase letters, numbers and hyphens")
    .optional()
    .or(z.literal("")),
  department: z.string().trim().min(2, "Department is required").max(80),
  location: z.string().trim().min(2, "Location is required").max(80),
  jobType: z.enum(JOB_TYPES),
  experience: z.string().trim().min(1, "Experience is required").max(60),
  description: z.string().min(1, "Description is required").max(50000),
  requirements: lines, // one per line
  benefits: lines,
  lastDate: z.string().optional().or(z.literal("")),
  status: z.enum(["open", "closed"]),
  seoTitle: optText(70),
  seoDescription: optText(170),
});
export type JobFormInput = z.input<typeof jobFormSchema>;

export const applicationStatusSchema = z.enum(APPLICATION_STATUSES);
export const inquiryStatusSchema = z.enum(["new", "read", "replied", "archived"]);

export const statsSchema = z
  .array(z.object({ value: z.string().trim().min(1).max(12), label: z.string().trim().min(2).max(40) }))
  .min(1)
  .max(4);

export const serviceOverrideSchema = z.object({
  slug: z.string(),
  short: z.string().trim().max(200),
  intro: z.string().max(4000), // paragraphs separated by blank lines
});
