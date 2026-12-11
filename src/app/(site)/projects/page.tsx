import type { Metadata } from "next";
import { Suspense } from "react";
import { CtaBand } from "@/components/home/CtaBand";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { ProjectsExplorer } from "@/components/projects/ProjectsExplorer";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { PageHeader } from "@/components/ui/Section";
import { getPublishedProjects } from "@/lib/data/projects";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Projects: Towers, Villas, Steel & K-Span, Military",
  description:
    "Completed and ongoing projects by Gulf Eagle Contracting: towers, villa compounds, K-Span and steel structures, and military facilities across the UAE.",
  path: "/projects",
});

export default async function ProjectsPage() {
  const projects = await getPublishedProjects();
  return (
    <>
      <Breadcrumbs items={[{ name: "Projects", path: "/projects" }]} />
      <PageHeader
        eyebrow="Projects"
        title="Proven results across the UAE"
        intro="Military facilities, towers, villa compounds, K-Span and steel structures delivered for government, defence and private clients."
        image="site-tile-tower"
        imagePosition="50% 40%"
      />
      <Suspense
        fallback={
          <div className="container-site grid gap-6 py-12 sm:grid-cols-2 lg:grid-cols-3">
            {projects
              .filter((p) => p.cover)
              .map((p) => (
                <ProjectCard key={p.slug} project={p} tone="light" />
              ))}
          </div>
        }
      >
        <ProjectsExplorer projects={projects} />
      </Suspense>
      <CtaBand title="Have a project in mind?" text="Tell us what you need to build and our team will get back to you." />
    </>
  );
}
