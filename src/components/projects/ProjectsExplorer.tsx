"use client";

import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import {
  categoryLabel,
  isProjectCategory,
  isProjectStatus,
  PROJECT_CATEGORIES,
  statusLabel,
  type Project,
} from "@/lib/projects-shared";
import { ProjectCard } from "./ProjectCard";
import { ProjectTable } from "./ProjectTable";

/**
 * Filters projects by ?status= and ?category= (the same URLs the old site's
 * Completed/Ongoing pages redirect to). Filtering happens on the client so the
 * page itself stays fully static.
 */
export function ProjectsExplorer({ projects }: { projects: Project[] }) {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const status = params.get("status");
  const category = params.get("category");
  const s = isProjectStatus(status) ? status : null;
  const c = isProjectCategory(category) ? category : null;

  const setParam = (key: "status" | "category", value: string | null) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    const q = next.toString();
    router.replace(q ? `${pathname}?${q}` : pathname, { scroll: false });
  };

  const filtered = projects.filter((p) => (!s || p.status === s) && (!c || p.category === c));
  const withPhotos = filtered.filter((p) => p.cover);
  const usedCategories = PROJECT_CATEGORIES.filter((cat) => projects.some((p) => p.category === cat));

  const chip = (active: boolean) =>
    `inline-flex min-h-11 items-center rounded-full px-5 text-[0.9375rem] font-medium transition-colors ${
      active ? "bg-ink text-white" : "bg-surface hover:bg-brand hover:text-white"
    }`;

  return (
    <>
      <div className="container-site grid gap-4">
        <div role="group" aria-label="Filter by status" className="flex flex-wrap gap-2">
          <button type="button" className={chip(!s)} aria-pressed={!s} onClick={() => setParam("status", null)}>
            All projects
          </button>
          {(["completed", "ongoing"] as const).map((st) => (
            <button
              key={st}
              type="button"
              className={chip(s === st)}
              aria-pressed={s === st}
              onClick={() => setParam("status", st)}
            >
              {statusLabel[st]}
            </button>
          ))}
        </div>
        <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-2">
          <button type="button" className={chip(!c)} aria-pressed={!c} onClick={() => setParam("category", null)}>
            All categories
          </button>
          {usedCategories.map((cat) => (
            <button
              key={cat}
              type="button"
              className={chip(c === cat)}
              aria-pressed={c === cat}
              onClick={() => setParam("category", cat)}
            >
              {categoryLabel[cat]}
            </button>
          ))}
        </div>
        <p aria-live="polite" className="text-sm text-muted">
          Showing {filtered.length} of {projects.length} projects
        </p>
      </div>

      {withPhotos.length > 0 && (
        <section aria-labelledby="featured-heading" className="container-site py-12">
          <h2 id="featured-heading" className="sr-only">
            Projects with photos
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {withPhotos.map((p) => (
              <ProjectCard key={p.slug} project={p} tone="light" />
            ))}
          </div>
        </section>
      )}

      <section data-aos="fade-up" aria-labelledby="record-heading" className="container-site py-12">
        <h2 id="record-heading" className="text-[2rem] font-bold lg:text-5xl">
          Project record
        </h2>
        <p className="mt-3 max-w-2xl text-muted">
          A selection of the projects Gulf Eagle Contracting has delivered for military, government and private
          clients.
        </p>
        {filtered.length ? (
          <div className="mt-8">
            <ProjectTable projects={filtered} />
          </div>
        ) : (
          <p className="mt-8 rounded-tile bg-surface p-8">
            No projects match these filters.{" "}
            <Link href="/projects" className="underline underline-offset-4">
              Clear filters
            </Link>
          </p>
        )}
      </section>
    </>
  );
}
