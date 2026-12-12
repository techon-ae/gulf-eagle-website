import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Gallery } from "@/components/gallery/Gallery";
import { CtaBand } from "@/components/home/CtaBand";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { ProjectImg } from "@/components/projects/ProjectImg";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { PillLink } from "@/components/ui/Button";
import { SITE_URL } from "@/content/site";
import { getProjectBySlug, getPublishedProjects } from "@/lib/data/projects";
import { toGalleryItems } from "@/lib/gallery";
import { images, type ImageKey } from "@/lib/images.generated";
import { categoryLabel, statusLabel, type Project } from "@/lib/projects-shared";
import { absoluteUrl, pageMetadata } from "@/lib/seo";

/** Dynamic params stay allowed to block; keeps regeneration working after admin edits. */
export const instant = false;

export async function generateStaticParams() {
  const all = await getPublishedProjects();
  return all.map((p) => ({ slug: p.slug }));
}

const coverSrc = (p: Project) =>
  p.cover?.key ? images[p.cover.key as ImageKey]?.src : p.cover?.url;

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const p = await getProjectBySlug((await params).slug);
  if (!p) return {};
  return pageMetadata({
    title: p.seoTitle || p.title,
    description: p.seoDescription || p.shortDescription,
    path: `/projects/${p.slug}`,
    image: coverSrc(p),
  });
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const project = await getProjectBySlug((await params).slug);
  if (!project) notFound();
  const related = (await getPublishedProjects())
    .filter((p) => p.slug !== project.slug && p.category === project.category && p.cover)
    .slice(0, 3);

  const facts = [
    ["Status", statusLabel[project.status]],
    ["Category", categoryLabel[project.category]],
    ["Client", project.client],
    ["Consultant", project.consultant],
    ["Location", project.location],
    [
      "Year",
      project.startYear && project.endYear && project.startYear !== project.endYear
        ? `${project.startYear} - ${project.endYear}`
        : (project.endYear ?? project.startYear)?.toString(),
    ],
    ["Project no.", project.projectNo],
  ].filter((f): f is [string, string] => Boolean(f[1]));

  const gallery = toGalleryItems(project.gallery);
  const cover = coverSrc(project);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CreativeWork",
          "@id": absoluteUrl(`/projects/${project.slug}#project`),
          name: project.title,
          description: project.shortDescription,
          url: absoluteUrl(`/projects/${project.slug}`),
          creator: { "@id": `${SITE_URL}/#organization` },
          ...(project.endYear ? { dateCreated: String(project.endYear) } : {}),
          ...(project.location ? { locationCreated: { "@type": "Place", name: project.location } } : {}),
          ...(gallery.length
            ? {
                image: gallery.map((g) => ({
                  "@type": "ImageObject",
                  contentUrl: g.src.startsWith("http") ? g.src : absoluteUrl(g.src),
                  caption: g.alt,
                })),
              }
            : {}),
          dateModified: project.updatedAt,
        }}
      />
      <Breadcrumbs
        items={[
          { name: "Projects", path: "/projects" },
          { name: project.title, path: `/projects/${project.slug}` },
        ]}
      />
      <header className="container-site grid gap-10 pt-10 pb-12 lg:grid-cols-[1fr_minmax(0,560px)] lg:items-center lg:gap-16 lg:pt-16">
        <div>
          <p className="text-[0.9375rem] text-brand-dark">
            {categoryLabel[project.category]} · {statusLabel[project.status]}
          </p>
          <h1 className="mt-3 text-[2.25rem] leading-[1.15] font-bold sm:text-5xl lg:text-[3.5rem] lg:leading-[1.2]">
            {project.title}
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">{project.shortDescription}</p>
        </div>
        {project.cover && cover && (
          <div className="relative aspect-[4/3] overflow-hidden rounded-card bg-surface">
            <ProjectImg image={project.cover} preload sizes="(min-width: 1024px) 560px, 100vw" />
          </div>
        )}
      </header>

      <section aria-labelledby="facts-heading" className="container-site py-6">
        <h2 id="facts-heading" className="sr-only">
          Project facts
        </h2>
        <dl className="grid gap-px overflow-hidden rounded-card bg-white sm:grid-cols-2 lg:grid-cols-4">
          {facts.map(([k, v]) => (
            <div key={k} className="bg-surface p-6">
              <dt className="text-sm text-muted">{k}</dt>
              <dd className="mt-1 text-lg font-medium">{v}</dd>
            </div>
          ))}
        </dl>
      </section>

      {project.details && (
        <section data-aos="fade-up" aria-label="Project details" className="container-site py-10">
          <div
            className="prose-gec max-w-3xl text-lg leading-relaxed text-muted"
            dangerouslySetInnerHTML={{ __html: project.details }}
          />
        </section>
      )}

      {gallery.length > 1 && (
        <section data-aos="fade-up" aria-labelledby="gallery-heading" className="container-site py-12">
          <h2 id="gallery-heading" className="text-[2rem] font-bold lg:text-5xl">
            Gallery
          </h2>
          <div className="mt-8">
            <Gallery items={gallery} />
          </div>
        </section>
      )}

      {related.length > 0 && (
        <section data-aos="fade-up" aria-labelledby="related-heading" className="container-site py-12">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 id="related-heading" className="text-[2rem] font-bold lg:text-5xl">
              Related projects
            </h2>
            <PillLink href={`/projects?category=${project.category}`}>All {categoryLabel[project.category]}</PillLink>
          </div>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => (
              <ProjectCard key={p.slug} project={p} tone="light" />
            ))}
          </div>
        </section>
      )}
      <CtaBand title="Planning a similar project?" text="Tell us about it and our team will get back to you." />
    </>
  );
}
