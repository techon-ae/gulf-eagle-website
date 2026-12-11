/** Project types and labels shared by the public site, admin and seed scripts. */
export const PROJECT_STATUSES = ["completed", "ongoing"] as const;
export type ProjectStatus = (typeof PROJECT_STATUSES)[number];

export const PROJECT_CATEGORIES = [
  "tower",
  "villa",
  "steel-k-span",
  "military",
  "civil",
  "infrastructure",
  "industrial",
  "maintenance",
  "mep",
] as const;
export type ProjectCategory = (typeof PROJECT_CATEGORIES)[number];

export const categoryLabel: Record<ProjectCategory, string> = {
  tower: "Towers",
  villa: "Villas",
  "steel-k-span": "Steel & K-Span",
  military: "Military",
  civil: "Civil",
  infrastructure: "Infrastructure",
  industrial: "Industrial",
  maintenance: "Maintenance",
  mep: "MEP",
};

export const statusLabel: Record<ProjectStatus, string> = {
  completed: "Completed",
  ongoing: "Ongoing",
};

/** An image is either a key from the processed registry or an uploaded URL. */
export type ProjectImage = { key?: string; url?: string; alt: string; width?: number; height?: number };

export type Project = {
  id: string;
  title: string;
  slug: string;
  status: ProjectStatus;
  category: ProjectCategory;
  client?: string;
  consultant?: string;
  location?: string;
  startYear?: number;
  endYear?: number;
  valueAed?: number;
  projectNo?: string;
  shortDescription: string;
  details?: string; // sanitized HTML
  cover?: ProjectImage;
  gallery: ProjectImage[];
  featured: boolean;
  published: boolean;
  seoTitle?: string;
  seoDescription?: string;
  updatedAt: string; // ISO
};

export const isProjectStatus = (v: unknown): v is ProjectStatus =>
  typeof v === "string" && (PROJECT_STATUSES as readonly string[]).includes(v);
export const isProjectCategory = (v: unknown): v is ProjectCategory =>
  typeof v === "string" && (PROJECT_CATEGORIES as readonly string[]).includes(v);
