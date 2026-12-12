import Link from "next/link";
import { ArrowUpRight } from "@/components/ui/icons";
import { SiteImage } from "@/components/ui/SiteImage";
import { getServices } from "@/lib/data/settings";
import type { ImageKey } from "@/lib/images.generated";
import { CtaStrip } from "./shared";

/** Real GEC photos chosen to fill a wide card; the service's own image is the fallback. */
const photos: Record<string, ImageKey> = {
  "civil-construction": "projects-office-tower-abu-dhabi-01",
  "metal-structure": "services-metal-structure-steel-frame",
  "caravans-manufacturing": "services-caravans-two-storey-cabins",
  "mep-services": "site-service-mep-parking",
};

export async function ServiceCards() {
  const services = await getServices();
  return (
    <section aria-labelledby="experience-intro" className="container-site py-16 lg:py-24">
      <div className="text-center">
        <p className="text-sm font-bold tracking-widest text-brand-dark uppercase">Great experience in building</p>
        <h2 id="experience-intro" className="mt-3 text-3xl font-bold sm:text-4xl">
          Our core services
        </h2>
        <span aria-hidden="true" className="mx-auto mt-4 block h-1 w-16 bg-brand" />
      </div>
      <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {services.map((s) => (
          <li
            key={s.slug}
            className="group relative flex flex-col overflow-hidden rounded-tile border border-line bg-white shadow-[0_12px_40px_rgba(0,0,0,0.06)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_60px_rgba(0,0,0,0.14)]"
          >
            <div className="relative aspect-[4/3] overflow-hidden border-b-4 border-brand">
              <SiteImage
                name={photos[s.slug] ?? s.image}
                fill
                sizes="(min-width: 1024px) 330px, (min-width: 640px) 50vw, 100vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="flex flex-1 flex-col p-6">
              <h3 className="text-xl leading-tight font-bold">{s.title}</h3>
              <p className="mt-3 text-[0.9375rem] leading-relaxed text-muted">{s.short}</p>
              <Link
                href={`/services/${s.slug}`}
                className="mt-auto flex items-center justify-between pt-6 text-sm font-bold uppercase after:absolute after:inset-0"
              >
                <span>
                  Learn more<span className="sr-only"> about {s.title}</span>
                </span>
                <span className="flex size-11 items-center justify-center rounded-full bg-ink text-white transition-colors group-hover:bg-brand">
                  <ArrowUpRight className="size-4" />
                </span>
              </Link>
            </div>
          </li>
        ))}
      </ul>
      <CtaStrip text="Offering high quality construction solutions" href="/contact" label="Build your dream now" />
    </section>
  );
}
