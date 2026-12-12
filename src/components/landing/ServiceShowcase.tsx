"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight } from "@/components/ui/icons";
import { SiteImage } from "@/components/ui/SiteImage";
import type { ImageKey } from "@/lib/images.generated";

type Item = { slug: string; title: string; image: ImageKey; points: string[] };

/** Large service index. Hovering or choosing a name changes the photo and scope list. */
export function ServiceShowcase({ items }: { items: Item[] }) {
  const [active, setActive] = useState(0);
  const item = items[active];
  return (
    <section aria-labelledby="scope-heading" className="container-site py-20 lg:px-24 lg:py-32">
      <h2 data-aos="fade-up" id="scope-heading" className="text-sm font-bold tracking-widest text-brand-dark uppercase">
        What we take on
      </h2>
      <div className="mt-8 grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
        <ul data-aos="fade-up" className="border-t-2 border-ink">
          {items.map((s, i) => (
            <li key={s.slug} className="border-b border-ink/15">
              <button
                type="button"
                aria-pressed={i === active}
                onClick={() => setActive(i)}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                className={`flex w-full items-center justify-between gap-4 py-6 text-left text-3xl leading-tight font-bold transition-colors lg:py-8 lg:text-[2.75rem] ${
                  i === active ? "text-ink" : "text-ink/30"
                }`}
              >
                {s.title}
                <span aria-hidden="true" className={`h-1 shrink-0 bg-brand transition-all duration-500 ${i === active ? "w-16" : "w-0"}`} />
              </button>
            </li>
          ))}
        </ul>

        <div data-aos="fade-up" data-aos-delay="150">
          <div className="relative aspect-[4/3] overflow-hidden bg-surface">
            <SiteImage key={item.image} name={item.image} fill sizes="(min-width: 1024px) 560px, 100vw" className="object-cover" />
          </div>
          <ul className="mt-6 grid gap-x-8 sm:grid-cols-2">
            {item.points.map((point) => (
              <li key={point} className="border-b border-ink/15 py-3 text-[0.9375rem]">
                {point}
              </li>
            ))}
          </ul>
          <Link href={`/services/${item.slug}`} className="mt-8 inline-flex items-center gap-3 bg-ink px-7 py-4 text-sm font-bold tracking-widest text-white uppercase transition-colors hover:bg-brand-dark">
            Explore {item.title}
            <ArrowUpRight className="size-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
