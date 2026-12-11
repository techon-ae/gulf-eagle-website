import Link from "next/link";
import { ArrowUpRight } from "@/components/ui/icons";
import { categoryLabel, type Project } from "@/lib/projects-shared";
import { ProjectImg } from "./ProjectImg";

/** Figma "Proven results" card. `tone="dark"` on the black section, `light` on white pages. */
export function ProjectCard({
  project,
  tone = "dark",
  headingLevel: H = "h3",
}: {
  project: Project;
  tone?: "dark" | "light";
  headingLevel?: "h2" | "h3";
}) {
  const dark = tone === "dark";
  const outer = dark ? "#000" : "#fff";
  return (
    <article
      className={`group relative flex flex-col rounded-tile p-5 pb-8 ${dark ? "bg-card-dark text-white" : "bg-surface text-ink"}`}
    >
      <div className="relative aspect-square overflow-hidden rounded-xl bg-black/20">
        {project.cover && (
          <ProjectImg
            image={project.cover}
            sizes="(min-width: 1024px) 360px, (min-width: 640px) 45vw, 90vw"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        )}
      </div>
      <p className={`mt-5 text-xs font-medium tracking-wide uppercase ${dark ? "text-[#ff6b5e]" : "text-brand-dark"}`}>
        {categoryLabel[project.category]}
        {project.location ? ` · ${project.location}` : ""}
      </p>
      <H className="mt-2 font-sans text-2xl leading-tight font-semibold tracking-normal lg:text-[1.75rem]">
        {project.title}
      </H>
      <p className={`mt-3 line-clamp-2 leading-relaxed ${dark ? "text-muted-dark" : "text-muted"}`}>
        {project.shortDescription}
      </p>
      <Link
        href={`/projects/${project.slug}`}
        className="mt-auto self-start pt-6 underline decoration-1 underline-offset-4 after:absolute after:inset-0 hover:text-brand"
      >
        Learn more<span className="sr-only"> about {project.title}</span>
      </Link>
      <div className="notch" style={{ ["--notch-bg" as string]: outer }}>
        <span className="flex size-12 items-center justify-center rounded-btn bg-brand text-white transition-colors group-hover:bg-white group-hover:text-brand">
          <ArrowUpRight className="size-4" />
        </span>
      </div>
    </article>
  );
}
