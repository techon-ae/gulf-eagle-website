import type { Metadata } from "next";
import { AboutNav } from "@/components/about/AboutNav";
import { CtaBand } from "@/components/home/CtaBand";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { PageHeader } from "@/components/ui/Section";
import { SiteImage } from "@/components/ui/SiteImage";
import { chairman } from "@/content/pages";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Chairman's Message",
  description:
    "A message from Ali Al Dhaheri, Managing Director of Gulf Eagle Contracting, on three decades of construction in Abu Dhabi and Al Ain.",
  path: "/about/chairmans-message",
});

export default function ChairmanPage() {
  return (
    <>
      <Breadcrumbs
        items={[
          { name: "About", path: "/about" },
          { name: "Chairman's Message", path: "/about/chairmans-message" },
        ]}
      />
      <PageHeader eyebrow="Chairman's message" title="Building good relationships, one project at a time" />
      <AboutNav current="/about/chairmans-message" />
      <section className="container-site py-16 lg:py-24">
        <figure className="grid gap-8 rounded-card bg-surface p-4 sm:p-8 lg:grid-cols-[minmax(0,520px)_1fr] lg:gap-14">
          <div className="relative aspect-[4/5] overflow-hidden rounded-tile">
            <SiteImage
              name="projects-residential-tower-al-nahyan-abu-dhabi-02"
              fill
              preload
              sizes="(min-width: 1024px) 520px, 100vw"
              className="object-cover"
            />
          </div>
          <div className="flex flex-col py-4 lg:py-10 lg:pr-8">
            <blockquote className="grid gap-6 text-xl leading-relaxed lg:text-2xl lg:leading-relaxed">
              {chairman.message.map((p) => (
                <p key={p.slice(0, 20)}>{p}</p>
              ))}
            </blockquote>
            <figcaption className="mt-auto pt-10">
              <span className="block text-sm text-muted">For Gulf Eagle Contracting</span>
              <span className="mt-1 block text-xl font-semibold">{chairman.name}</span>
              <span className="block text-muted">{chairman.role}</span>
            </figcaption>
          </div>
        </figure>
      </section>
      <CtaBand />
    </>
  );
}
