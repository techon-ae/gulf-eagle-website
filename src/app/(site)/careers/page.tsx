import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/home/CtaBand";
import { ApplyForm } from "@/components/forms/ApplyForm";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { ArrowUpRight } from "@/components/ui/icons";
import { PageHeader } from "@/components/ui/Section";
import { jobTypeLabel } from "@/lib/careers-shared";
import { getOpenJobs } from "@/lib/data/jobs";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Careers",
  description:
    "Build your career with Gulf Eagle Contracting in Abu Dhabi. See open positions in construction, engineering, MEP and fabrication, or send us your CV.",
  path: "/careers",
});

export default async function CareersPage() {
  const jobs = await getOpenJobs();
  return (
    <>
      <Breadcrumbs items={[{ name: "Careers", path: "/careers" }]} />
      <PageHeader
        eyebrow="Careers"
        title="Build your career with GEC"
        intro="Join a UAE contractor with three decades of experience across towers, villas, steel structures, military facilities and MEP."
        image="site-banner-engineer-tablet"
        imagePosition="70% 40%"
      />
      <section aria-labelledby="openings-heading" className="container-site pb-16">
        <h2 id="openings-heading" className="text-[2rem] font-bold lg:text-5xl">
          Open positions
        </h2>
        {jobs.length ? (
          <ul className="mt-8 grid gap-4">
            {jobs.map((j) => (
              <li key={j.slug}>
                <Link
                  href={`/careers/${j.slug}`}
                  className="group relative flex flex-col gap-2 rounded-tile bg-surface p-6 pr-24 transition-colors hover:bg-brand sm:p-8 sm:pr-28"
                >
                  <span className="font-sans text-2xl font-semibold">{j.title}</span>
                  <span className="text-muted group-hover:text-ink/80">
                    {j.department} · {j.location} · {jobTypeLabel[j.jobType]} · {j.experience}
                  </span>
                  <span className="absolute top-1/2 right-6 flex size-12 -translate-y-1/2 items-center justify-center rounded-btn bg-ink text-white">
                    <ArrowUpRight className="size-4" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_minmax(0,560px)]">
            <div className="rounded-card bg-surface p-8 lg:p-10">
              <p className="font-display text-2xl font-bold">There are no open positions right now.</p>
              <p className="mt-4 text-lg leading-relaxed text-muted">
                We are always interested in experienced engineers, site staff, MEP technicians and fabrication
                specialists. Send us your CV and we will contact you when a suitable role opens.
              </p>
            </div>
            <ApplyForm jobSlug="general-application" jobTitle="a future position" />
          </div>
        )}
      </section>
      <CtaBand />
    </>
  );
}
