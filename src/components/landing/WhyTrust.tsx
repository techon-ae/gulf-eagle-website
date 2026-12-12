import Link from "next/link";
import { ArrowUpRight } from "@/components/ui/icons";
import { SiteImage } from "@/components/ui/SiteImage";

type Item = { title: string; body: string };

/* The large word and colour of each tile, in the order of the reasons. */
const tiles = [
  { lead: "1994", tone: "bg-brand-dark text-white", accent: "text-white", body: "text-white" },
  { lead: "On time", tone: "bg-surface", accent: "text-brand", body: "text-muted" },
  { lead: "Audited", tone: "bg-surface", accent: "text-brand", body: "text-muted" },
  { lead: "In-house", tone: "bg-night text-white", accent: "text-brand", body: "text-white/70" },
];

/** A mosaic: the site photo carries the heading, with one tile per reason beside it. */
export function WhyTrust({ items }: { items: Item[] }) {
  return (
    <section aria-labelledby="why-heading" className="container-site py-20 lg:py-28">
      <div className="grid gap-1 sm:grid-cols-2 lg:grid-cols-4">
        <div data-aos="fade-up" className="relative flex min-h-96 flex-col justify-end overflow-hidden bg-night p-7 text-white sm:col-span-2 lg:row-span-2 lg:p-10">
          <SiteImage name="stock-site-briefing" fill sizes="(min-width: 1024px) 700px, 100vw" className="object-cover" />
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-transparent" />
          <div className="relative">
            <h2 id="why-heading" className="text-4xl leading-[1.05] font-bold uppercase sm:text-5xl lg:text-6xl">
              Why clients <span className="block text-brand">trust us</span>
            </h2>
            <Link href="/about" className="mt-7 inline-flex items-center gap-3 border-b-2 border-brand pb-2 text-sm font-bold tracking-widest uppercase hover:text-white/70">
              About the company
              <ArrowUpRight className="size-4" />
            </Link>
          </div>
        </div>

        {items.map((it, i) => {
          const tile = tiles[i % tiles.length];
          return (
            <div key={it.title} data-aos="fade-up" data-aos-delay={i * 100} className="flex">
              <div className={`flex w-full flex-col justify-between gap-8 p-6 xl:p-8 ${tile.tone}`}>
                <p aria-hidden="true" className={`text-4xl leading-none font-bold xl:text-5xl ${tile.accent}`}>
                  {tile.lead}
                </p>
                <div>
                  <h3 className="text-lg leading-snug font-bold">{it.title}</h3>
                  <p className={`mt-2 text-sm leading-relaxed ${tile.body}`}>{it.body}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
