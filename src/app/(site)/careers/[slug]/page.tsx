import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ApplyForm } from "@/components/forms/ApplyForm";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { SITE_URL, company } from "@/content/site";
import { jobTypeLabel, type Job } from "@/lib/careers-shared";
import { getJobBySlug, getOpenJobs } from "@/lib/data/jobs";
import { absoluteUrl, pageMetadata } from "@/lib/seo";

// Cache Components needs at least one param at build time. With no open jobs,
// a placeholder slug is prerendered and resolves to the 404 page.
const PLACEHOLDER = "no-open-positions";

/** Dynamic params stay allowed to block; keeps regeneration working after admin edits. */
export const instant = false;

export async function generateStaticParams() {
  const jobs = await getOpenJobs();
  return jobs.length ? jobs.map((j) => ({ slug: j.slug })) : [{ slug: PLACEHOLDER }];
}

export async function generateMetadata({ params }: PageProps<"/careers/[slug]">): Promise<Metadata> {
  const job = await getJobBySlug((await params).slug);
  if (!job) return {};
  return pageMetadata({
    title: job.seoTitle || `${job.title} job in ${job.location}`,
    description:
      job.seoDescription || `${job.title} (${jobTypeLabel[job.jobType]}, ${job.experience}) at Gulf Eagle Contracting, ${job.location}.`,
    path: `/careers/${job.slug}`,
    noindex: job.status !== "open",
  });
}

const EMPLOYMENT_TYPE: Record<Job["jobType"], string> = {
  "full-time": "FULL_TIME",
  "part-time": "PART_TIME",
  contract: "CONTRACTOR",
  internship: "INTERN",
};

export default async function JobPage({ params }: PageProps<"/careers/[slug]">) {
  const job = await getJobBySlug((await params).slug);
  if (!job) notFound();
  const open = job.status === "open";

  return (
    <>
      {open && (
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "JobPosting",
            title: job.title,
            description: job.description,
            datePosted: job.createdAt.slice(0, 10),
            ...(job.lastDate ? { validThrough: job.lastDate } : {}),
            employmentType: EMPLOYMENT_TYPE[job.jobType],
            hiringOrganization: {
              "@type": "Organization",
              "@id": `${SITE_URL}/#organization`,
              name: company.name,
              sameAs: SITE_URL,
              logo: absoluteUrl("/images/brand/gec-logo.webp"),
            },
            jobLocation: {
              "@type": "Place",
              address: { "@type": "PostalAddress", addressLocality: job.location, addressCountry: company.countryCode },
            },
            directApply: true,
            url: absoluteUrl(`/careers/${job.slug}`),
          }}
        />
      )}
      <Breadcrumbs
        items={[
          { name: "Careers", path: "/careers" },
          { name: job.title, path: `/careers/${job.slug}` },
        ]}
      />
      <div className="container-site grid gap-12 py-10 lg:grid-cols-[1fr_minmax(0,520px)] lg:py-16">
        <article>
          <p className="text-[0.9375rem] text-brand-dark">{job.department}</p>
          <h1 className="mt-3 text-[2.25rem] leading-[1.15] font-bold sm:text-5xl lg:text-[3.5rem]">{job.title}</h1>
          <dl className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-tile bg-line sm:grid-cols-4">
            {[
              ["Location", job.location],
              ["Type", jobTypeLabel[job.jobType]],
              ["Experience", job.experience],
              ["Apply by", job.lastDate ? new Date(job.lastDate).toLocaleDateString("en-GB", { dateStyle: "medium" }) : "Open"],
            ].map(([k, v]) => (
              <div key={k} className="bg-surface p-4">
                <dt className="text-xs text-muted">{k}</dt>
                <dd className="mt-1 font-medium">{v}</dd>
              </div>
            ))}
          </dl>
          <div
            className="prose-gec mt-10 max-w-none text-lg leading-relaxed"
            dangerouslySetInnerHTML={{ __html: job.description }}
          />
          {[
            ["Requirements", job.requirements],
            ["Benefits", job.benefits],
          ].map(([title, items]) =>
            (items as string[]).length ? (
              <section key={title as string} className="mt-10">
                <h2 className="text-2xl font-bold">{title as string}</h2>
                <ul className="mt-4 grid gap-3">
                  {(items as string[]).map((r) => (
                    <li key={r} className="flex gap-3 text-lg text-muted">
                      <span aria-hidden="true" className="mt-2.5 size-2 shrink-0 rounded-full bg-brand" />
                      {r}
                    </li>
                  ))}
                </ul>
              </section>
            ) : null,
          )}
        </article>
        <aside className="lg:sticky lg:top-32 lg:self-start">
          {open ? (
            <ApplyForm jobSlug={job.slug} jobTitle={job.title} />
          ) : (
            <p className="rounded-card bg-surface p-8 text-lg">This position is closed and no longer accepts applications.</p>
          )}
        </aside>
      </div>
    </>
  );
}
