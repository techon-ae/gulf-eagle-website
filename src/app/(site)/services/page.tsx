import type { Metadata } from "next";
import { CtaBand } from "@/components/home/CtaBand";
import { Specialties } from "@/components/home/Specialties";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { ServiceCard } from "@/components/services/ServiceCard";
import { PageHeader } from "@/components/ui/Section";
import { getServices } from "@/lib/data/settings";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Core Construction Services",
  description:
    "Civil construction, metal structures and K-Span, caravans manufacturing and MEP services by Gulf Eagle Contracting in Abu Dhabi, UAE.",
  path: "/services",
});

export default async function ServicesPage() {
  const services = await getServices();
  return (
    <>
      <Breadcrumbs items={[{ name: "Core Construction", path: "/services" }]} />
      <PageHeader
        eyebrow="Core construction"
        title="Four divisions, one accountable contractor"
        intro="From high-rise towers to K-Span hangars, porta cabins and MEP installations, delivered by our own teams and facilities."
        image="site-tile-covered-parking"
        imagePosition="50% 35%"
      />
      <section aria-label="Services" className="container-site pb-16">
        <div className="grid gap-5 sm:grid-cols-2">
          {services.map((s, i) => (
            <ServiceCard key={s.slug} service={s} highlight={i === 0} headingLevel="h2" />
          ))}
        </div>
      </section>
      <Specialties />
      <CtaBand title="Not sure which service you need?" text="Describe your project and we will point you to the right team." />
    </>
  );
}
