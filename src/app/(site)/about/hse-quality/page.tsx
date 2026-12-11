import type { Metadata } from "next";
import { AboutNav } from "@/components/about/AboutNav";
import { CtaBand } from "@/components/home/CtaBand";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { PageHeader } from "@/components/ui/Section";
import { quality } from "@/content/pages";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "HSE & Quality Policy",
  description:
    "Gulf Eagle Contracting's ISO 9001 quality policy and health and safety policy: zero lost hours to injuries, induction training and annual review.",
  path: "/about/hse-quality",
});

function PolicyCard({ id, title, items, tone }: { id: string; title: string; items: string[]; tone: "grey" | "red" }) {
  return (
    <section
      aria-labelledby={id}
      className={`rounded-card p-8 sm:p-10 lg:p-12 ${tone === "red" ? "bg-brand text-white" : "bg-surface"}`}
    >
      <h2 id={id} className="text-3xl font-bold lg:text-4xl">
        {title}
      </h2>
      <ul className="mt-8 grid gap-5">
        {items.map((t) => (
          <li key={t.slice(0, 24)} className="flex gap-4 text-lg leading-relaxed">
            <span
              aria-hidden="true"
              className={`mt-2.5 size-2.5 shrink-0 rounded-full ${tone === "red" ? "bg-white" : "bg-brand"}`}
            />
            <span className={tone === "red" ? "text-white/90" : "text-muted"}>{t}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function QualityPage() {
  return (
    <>
      <Breadcrumbs
        items={[
          { name: "About", path: "/about" },
          { name: "HSE & Quality", path: "/about/hse-quality" },
        ]}
      />
      <PageHeader
        eyebrow="HSE & Quality"
        title="Quality and safety on every site"
        intro="An ISO 9001 quality management system and a safety culture that targets zero lost hours to injuries."
        image="site-banner-site-team"
        imagePosition="50% 30%"
      />
      <AboutNav current="/about/hse-quality" />
      <div className="container-site grid gap-6 py-16 lg:grid-cols-2 lg:py-24">
        <PolicyCard id="quality-heading" title="Quality Policy" items={quality.qualityPolicy} tone="grey" />
        <PolicyCard id="safety-heading" title="Health & Safety Policy" items={quality.safetyPolicy} tone="red" />
      </div>
      <CtaBand />
    </>
  );
}
