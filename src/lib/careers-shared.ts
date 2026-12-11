/** Careers types shared by the public site and admin. */
export const JOB_TYPES = ["full-time", "part-time", "contract", "internship"] as const;
export type JobType = (typeof JOB_TYPES)[number];
export const jobTypeLabel: Record<JobType, string> = {
  "full-time": "Full-time",
  "part-time": "Part-time",
  contract: "Contract",
  internship: "Internship",
};

export const APPLICATION_STATUSES = ["new", "reviewing", "shortlisted", "rejected", "hired"] as const;
export type ApplicationStatus = (typeof APPLICATION_STATUSES)[number];

export type Job = {
  id: string;
  title: string;
  slug: string;
  department: string;
  location: string;
  jobType: JobType;
  experience: string;
  description: string; // sanitized HTML
  requirements: string[];
  benefits: string[];
  lastDate?: string; // ISO date
  status: "open" | "closed";
  seoTitle?: string;
  seoDescription?: string;
  createdAt: string;
  updatedAt: string;
};
