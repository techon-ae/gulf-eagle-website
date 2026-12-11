import type { MetadataRoute } from "next";
import { cacheLife, cacheTag } from "next/cache";
import { services } from "@/content/pages";
import { getOpenJobs } from "@/lib/data/jobs";
import { getPublishedProjects } from "@/lib/data/projects";
import { toGalleryItems } from "@/lib/gallery";
import { absoluteUrl } from "@/lib/seo";

/** Static pages' content date. Bump when static copy changes. */
const CONTENT_DATE = "2026-12-11";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  "use cache";
  cacheLife("days");
  cacheTag("projects", "jobs");

  const [projects, jobs] = await Promise.all([getPublishedProjects(), getOpenJobs()]);

  const staticPages: MetadataRoute.Sitemap = [
    { path: "/", priority: 1 },
    { path: "/about", priority: 0.8 },
    { path: "/about/hse-quality", priority: 0.6 },
    { path: "/about/chairmans-message", priority: 0.5 },
    { path: "/services", priority: 0.9 },
    { path: "/projects", priority: 0.9 },
    { path: "/careers", priority: 0.6 },
    { path: "/contact", priority: 0.7 },
    { path: "/privacy-policy", priority: 0.2 },
  ].map(({ path, priority }) => ({ url: absoluteUrl(path), lastModified: CONTENT_DATE, priority }));

  const servicePages = services.map((s) => ({
    url: absoluteUrl(`/services/${s.slug}`),
    lastModified: CONTENT_DATE,
    priority: 0.8,
    images: toGalleryItems([s.image, ...s.gallery]).map((g) => absoluteUrl(g.src)),
  }));

  const projectPages = projects.map((p) => ({
    url: absoluteUrl(`/projects/${p.slug}`),
    lastModified: p.updatedAt,
    priority: p.cover ? 0.7 : 0.4,
    images: toGalleryItems([...(p.cover ? [p.cover] : []), ...p.gallery])
      .map((g) => (g.src.startsWith("http") ? g.src : absoluteUrl(g.src)))
      .filter((v, i, a) => a.indexOf(v) === i),
  }));

  const jobPages = jobs.map((j) => ({
    url: absoluteUrl(`/careers/${j.slug}`),
    lastModified: j.updatedAt,
    priority: 0.6,
  }));

  return [...staticPages, ...servicePages, ...projectPages, ...jobPages];
}
