import type { Metadata } from "next";
import { ChairmanQuote } from "@/components/home/ChairmanQuote";
import { ContactSection } from "@/components/home/ContactSection";
import { ExperienceBand } from "@/components/landing/ExperienceBand";
import { Hero } from "@/components/landing/Hero";
import { ProcessSteps } from "@/components/landing/ProcessSteps";
import { ProjectRows } from "@/components/landing/ProjectRows";
import { ServiceCards } from "@/components/landing/ServiceCards";
import { ServiceShowcase } from "@/components/landing/ServiceShowcase";
import { WhatWeDo } from "@/components/landing/WhatWeDo";
import { WhyTrust } from "@/components/landing/WhyTrust";
import { home } from "@/content/pages";
import { getServices } from "@/lib/data/settings";
import type { ImageKey } from "@/lib/images.generated";
import { pageMetadata } from "@/lib/seo";

const scopePhotos: Record<string, ImageKey> = {
  "civil-construction": "site-service-civil-construction",
  "metal-structure": "projects-k-span-construction-01",
  "caravans-manufacturing": "services-caravans-porta-cabins-row",
  "mep-services": "site-service-mep-parking",
};

export const metadata: Metadata = pageMetadata({
  title: "Gulf Eagle Contracting | UAE Construction Company since 1994",
  description:
    "Privately owned UAE contractor since 1994. Towers, villa compounds, steel and K-Span structures, military facilities, caravans and MEP services across Abu Dhabi and the Emirates.",
  path: "/",
});

export default async function HomePage() {
  const services = await getServices();
  return (
    <div className="font-figma">
      <Hero />
      <ServiceCards />
      <WhatWeDo />
      <ServiceShowcase
        items={services.map((s) => ({
          slug: s.slug,
          title: s.title,
          image: scopePhotos[s.slug] ?? s.image,
          points: s.lists?.[0]?.items ?? [],
        }))}
      />
      <ExperienceBand />
      <ProcessSteps />
      <ProjectRows />
      <ChairmanQuote />
      <WhyTrust items={home.why} />
      <ContactSection title={home.contactTitle} intro={home.contactIntro} />
    </div>
  );
}
