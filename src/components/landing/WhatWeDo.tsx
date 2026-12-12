import { SiteImage } from "@/components/ui/SiteImage";
import { Bullets, RedButton } from "./shared";

export function WhatWeDo() {
  return (
    <section aria-labelledby="what-heading" className="bg-surface py-16 lg:py-24">
      <div className="container-site grid items-center gap-12 lg:grid-cols-2 lg:gap-16 lg:px-24">
        <div data-aos="fade-up" className="grid grid-cols-8">
          <div className="relative col-span-6 col-start-3 row-start-1 aspect-[9/8] overflow-hidden rounded-tile">
            <SiteImage name="stock-engineers-checklist" fill sizes="(min-width: 1024px) 420px, 75vw" className="object-cover" />
          </div>
          <div className="relative col-span-5 col-start-1 row-start-2 -mt-20 aspect-[6/5] overflow-hidden rounded-tile">
            <SiteImage name="stock-engineers-scaffolding" fill sizes="(min-width: 1024px) 300px, 62vw" className="object-cover" />
          </div>
          <div className="relative col-span-3 col-start-5 row-start-2 mt-12 aspect-square self-start overflow-hidden rounded-tile border-4 border-surface">
            <SiteImage name="stock-engineers-blockwork" fill sizes="(min-width: 1024px) 200px, 38vw" className="object-cover" />
          </div>
        </div>

        <div data-aos="fade-up" data-aos-delay="150">
          <h2 id="what-heading" className="text-3xl font-bold">
            What we do!
          </h2>
          <p className="mt-4 leading-relaxed text-muted">
            Civil construction, steel structures, caravan manufacturing and MEP works for government, military and private
            clients.
          </p>
          <Bullets
            items={[
              "Towers, villa compounds and hotels",
              "Steel, K-Span and Super-Span structures",
              "Military camps and protective structures",
              "Roads, sewerage and storm water networks",
            ]}
          />
          <h3 className="mt-8 text-3xl font-bold">Why work with us!</h3>
          <Bullets
            items={[
              "Documented quality management system",
              "In-house steel, caravan and carpentry facilities",
              "A safety culture that targets zero lost hours",
              "For all your construction needs",
            ]}
          />
          <div className="mt-8">
            <RedButton href="/about">Explore more</RedButton>
          </div>
        </div>
      </div>
    </section>
  );
}
