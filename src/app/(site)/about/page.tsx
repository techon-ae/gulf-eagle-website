import type { Metadata } from "next";
import { AboutNav } from "@/components/about/AboutNav";
import { CtaBand } from "@/components/home/CtaBand";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { PageHeader, SectionTitle } from "@/components/ui/Section";
import { SiteImage } from "@/components/ui/SiteImage";
import { about } from "@/content/pages";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Company Profile",
  description:
    "Gulf Eagle Contracting Co. LLC: a privately owned, full-service UAE contractor established in 1994, from military works to towers, villa compounds and hotels.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: "About", path: "/about" }]} />
      <PageHeader
        eyebrow="About us"
        title="A privately owned UAE contractor since 1994"
        intro="Full-service construction for military, government and private clients across the United Arab Emirates."
        image="site-banner-waterfront"
        imagePosition="50% 35%"
      />
      <AboutNav current="/about" />

      <section aria-labelledby="profile-heading" className="container-site grid gap-12 py-16 lg:grid-cols-[1fr_minmax(0,520px)] lg:gap-20 lg:py-24">
        <div>
          <SectionTitle id="profile-heading" lines="Our profile" />
          <div className="mt-8 grid gap-5 text-lg leading-relaxed text-muted">
            {about.profile.map((p) => (
              <p key={p.slice(0, 20)}>{p}</p>
            ))}
          </div>
        </div>
        <div className="relative aspect-[4/5] overflow-hidden rounded-card">
          <SiteImage
            name="projects-commercial-building-musaffah-abu-dhabi-01"
            fill
            preload
            sizes="(min-width: 1024px) 520px, 100vw"
            className="object-cover"
          />
        </div>
      </section>

      <section aria-labelledby="mission-heading" className="container-site py-10">
        <div className="relative rounded-card bg-surface px-6 pt-16 pb-12 sm:px-10 lg:px-14 lg:pt-20 lg:pb-16">
          <div className="notch-tl">
            <h2 id="mission-heading" className="pt-1 pr-2 font-sans text-[0.9375rem] font-normal tracking-normal text-brand-dark">
              Our mission
            </h2>
          </div>
          <p className="max-w-5xl text-2xl leading-[1.55] sm:text-3xl lg:text-[2.25rem]">{about.mission}</p>
          <p className="mt-8 max-w-4xl text-lg leading-relaxed text-muted">{about.missionMore}</p>
        </div>
      </section>

      <section aria-labelledby="principles-heading" className="container-site py-16 lg:py-24">
        <SectionTitle id="principles-heading" lines="What drives us" />
        <dl className="mt-10 border-t-2 border-ink">
          {about.principles.map((p) => (
            <div key={p.title} className="grid gap-3 border-b border-ink/15 py-7 md:grid-cols-[minmax(0,360px)_1fr] md:gap-10">
              <dt className="font-display text-2xl font-bold">{p.title}</dt>
              <dd className="max-w-3xl text-[1.0625rem] leading-relaxed text-muted">{p.body}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="values-heading" className="container-site grid gap-12 py-16 lg:grid-cols-2 lg:py-24">
        <div>
          <SectionTitle id="values-heading" lines="Our values" />
          <ul className="mt-8 grid gap-3">
            {about.values.map((v) => (
              <li key={v} className="flex items-center gap-4 rounded-2xl bg-surface px-6 py-5 text-lg">
                <span aria-hidden="true" className="size-2.5 shrink-0 rounded-full bg-brand" />
                {v}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-[2rem] leading-[1.2] font-bold sm:text-[2.5rem] lg:text-5xl">Our experience</h2>
          <p className="mt-4 text-lg text-muted">Sectors we have built for:</p>
          <ul className="mt-6 flex flex-wrap gap-3">
            {about.sectors.map((s) => (
              <li key={s} className="rounded-full border border-line px-5 py-2.5">
                {s}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="facilities-heading" className="px-2 sm:px-4 lg:px-7">
        <div className="rounded-card bg-ink py-16 text-white lg:py-24">
          <div className="container-site lg:px-[4.75rem]">
            <SectionTitle id="facilities-heading" lines={["In-house facilities", "in Musaffah, Abu Dhabi"]} />
            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {about.facilities.map((f) => (
                <article key={f.title} className="rounded-tile bg-card-dark p-5 pb-8">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
                    <SiteImage name={f.image} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" />
                  </div>
                  <h3 className="mt-6 font-sans text-2xl font-semibold tracking-normal">{f.title}</h3>
                  <p className="mt-3 leading-relaxed text-muted-dark">{f.body}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CtaBand text="Talk to our team about your next tower, villa compound, steel structure or camp." />
    </>
  );
}
