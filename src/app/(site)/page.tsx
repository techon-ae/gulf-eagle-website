import type { Metadata } from "next";
import { AboutPanel } from "@/components/home/AboutPanel";
import { ChairmanQuote } from "@/components/home/ChairmanQuote";
import { ContactSection } from "@/components/home/ContactSection";
import { Hero } from "@/components/home/Hero";
import { Specialties } from "@/components/home/Specialties";
import { WhyAccordion } from "@/components/home/WhyAccordion";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { SectorTiles } from "@/components/home/SectorTiles";
import { ServiceCard } from "@/components/services/ServiceCard";
import { PillLink } from "@/components/ui/Button";
import { SectionTitle } from "@/components/ui/Section";
import { home } from "@/content/pages";
import { getServices } from "@/lib/data/settings";
import { getFeaturedProjects } from "@/lib/data/projects";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Gulf Eagle Contracting | UAE Construction Company since 1994",
  description:
    "Privately owned UAE contractor since 1994. Towers, villa compounds, steel and K-Span structures, military facilities, caravans and MEP services across Abu Dhabi and the Emirates.",
  path: "/",
});

export default async function HomePage() {
  const [featured, services] = await Promise.all([getFeaturedProjects(6), getServices()]);
  return (
    <>
      <Hero />
      <AboutPanel />

      <section aria-labelledby="expertise-heading" className="container-site py-16 lg:py-24">
        <SectionTitle id="expertise-heading" lines={home.expertiseTitle} />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {services.map((s, i) => (
            <ServiceCard key={s.slug} service={s} highlight={i === 0} />
          ))}
        </div>
      </section>

      <SectorTiles />

      <section aria-labelledby="projects-heading" className="px-2 sm:px-4 lg:px-7">
        <div className="rounded-card bg-ink py-16 text-white lg:py-24">
          <div className="container-site lg:px-[4.75rem]">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <SectionTitle id="projects-heading" lines={home.projectsTitle} />
              <PillLink href="/projects" variant="light">
                View all projects
              </PillLink>
            </div>
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {featured.map((p) => (
                <ProjectCard key={p.slug} project={p} />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="why-heading"
        className="container-site grid gap-12 py-16 lg:grid-cols-[minmax(0,540px)_1fr] lg:gap-[8.5rem] lg:py-40"
      >
        <div>
          <h2 id="why-heading" className="text-[2rem] leading-[1.2] font-bold sm:text-[2.5rem] lg:text-5xl lg:leading-[1.25]">
            {home.whyTitle}
          </h2>
          <p className="mt-8 text-[1.0625rem] leading-relaxed text-muted">{home.whyIntro}</p>
          <PillLink href="/contact" className="mt-8 min-h-[52px]">
            Start your project
          </PillLink>
        </div>
        <WhyAccordion items={home.why} />
      </section>

      <ChairmanQuote />
      <Specialties />
      <ContactSection title={home.contactTitle} intro={home.contactIntro} />
    </>
  );
}
