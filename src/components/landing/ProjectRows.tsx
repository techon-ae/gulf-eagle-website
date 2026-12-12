import Link from "next/link";
import { ProjectImg } from "@/components/projects/ProjectImg";
import { ArrowUpRight } from "@/components/ui/icons";
import { getFeaturedProjects } from "@/lib/data/projects";
import { categoryLabel } from "@/lib/projects-shared";

/** Gallery wall on black: tall project photos, staggered, with ruled captions. */
export async function ProjectRows() {
  const projects = await getFeaturedProjects(3);
  return (
    <section aria-labelledby="projects-heading" className="bg-ink py-20 text-white lg:py-32">
      <div className="container-site lg:px-24">
        <div data-aos="fade-up" className="flex flex-wrap items-end justify-between gap-8">
          <h2 id="projects-heading" className="text-5xl leading-[1.02] font-bold uppercase lg:text-7xl">
            Selected
            <span className="block text-brand">work</span>
          </h2>
          <Link href="/projects" className="flex items-center gap-3 border-b-2 border-brand pb-2 text-sm font-bold tracking-widest uppercase hover:text-brand">
            View all projects
            <ArrowUpRight className="size-4" />
          </Link>
        </div>

        <ul className="mt-14 grid gap-x-8 gap-y-14 md:grid-cols-3">
          {projects.map((p, i) => (
            <li key={p.slug} data-aos="fade-up" data-aos-delay={i * 120} className={`group relative ${i === 1 ? "md:mt-20" : ""}`}>
              <div className="relative aspect-[5/7] overflow-hidden bg-night">
                {p.cover && (
                  <ProjectImg
                    image={p.cover}
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                )}
              </div>
              <div className="mt-5 border-t border-white/20 pt-4">
                <p className="text-xs font-semibold tracking-widest text-white/60 uppercase">
                  {categoryLabel[p.category]}
                  {p.location ? ` / ${p.location}` : ""}
                </p>
                <h3 className="mt-2 text-xl leading-snug font-bold">
                  <Link href={`/projects/${p.slug}`} className="after:absolute after:inset-0 group-hover:text-brand">
                    {p.title}
                  </Link>
                </h3>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
