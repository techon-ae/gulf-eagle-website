import Link from "next/link";
import { SectionTitle } from "@/components/ui/Section";
import { SiteImage } from "@/components/ui/SiteImage";
import { ArrowUpRight } from "@/components/ui/icons";
import type { ImageKey } from "@/lib/images.generated";

const tiles: { title: string; text: string; href: string; image: ImageKey }[] = [
  { title: "Towers", text: "Residential and commercial high-rise", href: "/projects?category=tower", image: "site-tile-tower" },
  { title: "Villa compounds", text: "Villas, hotels and housing", href: "/projects?category=villa", image: "site-tile-villas" },
  { title: "Steel and K-Span", text: "Hangars, sheds and covered parking", href: "/projects?category=steel-k-span", image: "site-tile-covered-parking" },
  { title: "MEP services", text: "Plant rooms, fire fighting, HVAC", href: "/projects?category=mep", image: "site-tile-mep-equipment" },
];

/** Browse-by-sector tiles (the old site's four category tiles, rebuilt in the Figma notch style). */
export function SectorTiles() {
  return (
    <section aria-labelledby="sectors-heading" className="container-site pb-16 lg:pb-24">
      <SectionTitle id="sectors-heading" lines={["Browse our work", "by sector"]} />
      <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:gap-5">
        {tiles.map((t) => (
          <li key={t.title} className="group relative isolate overflow-hidden rounded-card bg-ink">
            <div className="relative aspect-[16/10] sm:aspect-[2/1]">
              <SiteImage
                name={t.image}
                fill
                sizes="(min-width: 1400px) 672px, (min-width: 640px) 50vw, 100vw"
                className="object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none"
              />
              <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            </div>
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 text-white lg:p-8">
              <div>
                <h3 className="font-sans text-2xl font-semibold tracking-normal">
                  <Link href={t.href} className="after:absolute after:inset-0">
                    {t.title}
                  </Link>
                </h3>
                <p className="mt-1 text-[0.9375rem] text-white/85">{t.text}</p>
              </div>
              <span className="flex size-12 shrink-0 items-center justify-center rounded-btn bg-brand-dark text-white transition-colors group-hover:bg-white group-hover:text-ink">
                <ArrowUpRight className="size-5" />
              </span>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
