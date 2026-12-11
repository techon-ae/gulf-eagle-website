import "server-only";
import { Schema, model, models, type InferSchemaType, type Model } from "mongoose";
import { APPLICATION_STATUSES, JOB_TYPES } from "@/lib/careers-shared";
import { PROJECT_CATEGORIES, PROJECT_STATUSES } from "@/lib/projects-shared";

/* ---------- User (admin accounts) ---------- */
const userSchema = new Schema(
  {
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    name: { type: String, required: true, trim: true },
    passwordHash: { type: String, required: true },
    role: { type: String, enum: ["superadmin"], default: "superadmin" },
    lastLoginAt: Date,
  },
  { timestamps: true },
);
export type UserDoc = InferSchemaType<typeof userSchema>;
export const User = (models.User as Model<UserDoc>) || model("User", userSchema);

/* ---------- Project ---------- */
const imageSchema = new Schema(
  {
    key: String, // processed local image (public/images)
    url: String, // uploaded image (Cloudinary / local uploads)
    publicId: String, // Cloudinary id, for deletion
    alt: { type: String, default: "" },
    width: Number,
    height: Number,
  },
  { _id: false },
);

const projectSchema = new Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    status: { type: String, enum: PROJECT_STATUSES, required: true, default: "completed" },
    category: { type: String, enum: PROJECT_CATEGORIES, required: true },
    client: String,
    consultant: String,
    location: String,
    startYear: Number,
    endYear: Number,
    valueAed: Number,
    projectNo: String,
    shortDescription: { type: String, required: true },
    details: String, // sanitized HTML
    cover: imageSchema,
    gallery: { type: [imageSchema], default: [] },
    featured: { type: Boolean, default: false },
    published: { type: Boolean, default: true },
    seoTitle: String,
    seoDescription: String,
    sourceNote: String,
  },
  { timestamps: true },
);
projectSchema.index({ published: 1, status: 1, category: 1 });
export type ProjectDoc = InferSchemaType<typeof projectSchema>;
export const ProjectModel = (models.Project as Model<ProjectDoc>) || model("Project", projectSchema);

/* ---------- Job ---------- */
const jobSchema = new Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    department: { type: String, required: true },
    location: { type: String, required: true },
    jobType: { type: String, enum: JOB_TYPES, required: true },
    experience: { type: String, required: true },
    description: { type: String, required: true }, // sanitized HTML
    requirements: { type: [String], default: [] },
    benefits: { type: [String], default: [] },
    lastDate: Date,
    status: { type: String, enum: ["open", "closed"], default: "open" },
    seoTitle: String,
    seoDescription: String,
  },
  { timestamps: true },
);
export type JobDoc = InferSchemaType<typeof jobSchema>;
export const JobModel = (models.Job as Model<JobDoc>) || model("Job", jobSchema);

/* ---------- Application (CV stored in the DB: private, max 5 MB) ---------- */
const applicationSchema = new Schema(
  {
    jobSlug: { type: String, required: true, index: true },
    jobTitle: String,
    name: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, required: true },
    experience: String,
    coverNote: String,
    cv: {
      data: { type: Buffer, required: true, select: false },
      fileName: { type: String, required: true },
      mimeType: { type: String, required: true },
      size: Number,
    },
    status: { type: String, enum: APPLICATION_STATUSES, default: "new", index: true },
    notes: String,
  },
  { timestamps: true },
);
export type ApplicationDoc = InferSchemaType<typeof applicationSchema>;
export const ApplicationModel =
  (models.Application as Model<ApplicationDoc>) || model("Application", applicationSchema);

/* ---------- Inquiry (contact form) ---------- */
const inquirySchema = new Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true },
    phone: String,
    message: { type: String, required: true },
    status: { type: String, enum: ["new", "read", "replied", "archived"], default: "new", index: true },
  },
  { timestamps: true },
);
export type InquiryDoc = InferSchemaType<typeof inquirySchema>;
export const InquiryModel = (models.Inquiry as Model<InquiryDoc>) || model("Inquiry", inquirySchema);

/* ---------- Settings (key/value: stats, brochure, service overrides) ---------- */
const settingSchema = new Schema(
  {
    key: { type: String, required: true, unique: true },
    value: { type: Schema.Types.Mixed, required: true },
  },
  { timestamps: true },
);
export type SettingDoc = InferSchemaType<typeof settingSchema>;
export const SettingModel = (models.Setting as Model<SettingDoc>) || model("Setting", settingSchema);
