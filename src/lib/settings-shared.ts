/** Admin-editable settings and their defaults (used when no DB value exists). */
export type Stat = { value: string; label: string };
export type BrochureSetting = { href: string; size: string; updatedAt?: string };
export type ServiceOverride = { short?: string; intro?: string[] };

export const SETTING_KEYS = { stats: "stats", brochure: "brochure", services: "services" } as const;

/*
 * Default hero facts: verifiable from GEC sources. Replace from the admin
 * (Settings > Stats) with GEC's real headline numbers.
 */
export const DEFAULT_STATS: Stat[] = [
  { value: "1994", label: "Founded in Abu Dhabi" },
  { value: "80+", label: "Projects in our record" },
  { value: "4", label: "Core construction divisions" },
];

export const DEFAULT_BROCHURE: BrochureSetting = { href: "/brochure/gec-brochure.pdf", size: "3.8 MB" };
