import type { Metadata } from "next";
import { ChairmanQuote } from "@/components/home/ChairmanQuote";
import { ContactSection } from "@/components/home/ContactSection";
import { CraneStory } from "@/components/landing/CraneStory";
import { Loader } from "@/components/landing/Loader";
import { ProcessSteps } from "@/components/landing/ProcessSteps";
import { ProjectRows } from "@/components/landing/ProjectRows";
import { ServiceCards } from "@/components/landing/ServiceCards";
import { WhatWeDo } from "@/components/landing/WhatWeDo";
import { WhyTrust } from "@/components/landing/WhyTrust";
import { home } from "@/content/pages";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Gulf Eagle Contracting | UAE Construction Company since 1994",
  description:
    "Privately owned UAE contractor since 1994. Towers, villa compounds, steel and K-Span structures, military facilities, caravans and MEP services across Abu Dhabi and the Emirates.",
  path: "/",
});

export default function HomePage() {
  return (
    <div className="font-figma">
      <Loader />
      <CraneStory />
      <ServiceCards />
      <WhatWeDo />
      <ProcessSteps />
      <ProjectRows />
      <ChairmanQuote />
      <WhyTrust items={home.why} />
      <ContactSection title={home.contactTitle} intro={home.contactIntro} />
    </div>
  );
}
