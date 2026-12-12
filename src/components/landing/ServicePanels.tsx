"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight } from "@/components/ui/icons";
import { SiteImage } from "@/components/ui/SiteImage";
import type { ImageKey } from "@/lib/images.generated";

type Panel = { slug: string; title: string; short: string; image: ImageKey; points: string[] };

/** Photo panels, one open at a time: a row on desktop, a stack on small screens. */
export function ServicePanels({ services }: { services: Panel[] }) {
  const [active, setActive] = useState(0);
  return (
    <ul className="flex flex-col gap-1 overflow-hidden rounded-tile lg:h-[520px] lg:flex-row">
      {services.map((s, i) => {
        const open = i === active;
        return (
          <li
            key={s.slug}
            // Touch has no hover: it opens a panel with a tap on the title button.
            onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
            className={`group relative min-w-0 overflow-hidden bg-night text-white transition-[flex-grow,height] duration-500 ease-out motion-reduce:transition-none lg:h-auto lg:basis-0 ${
              open ? "h-[30rem] lg:grow-[2.6]" : "h-28 lg:grow"
            }`}
          >
            <SiteImage
              name={s.image}
              fill
              sizes="(min-width: 1024px) 640px, 100vw"
              className={`object-cover transition duration-700 motion-reduce:transition-none ${open ? "scale-100" : "scale-110 grayscale"}`}
            />
            <div
              aria-hidden="true"
              className={`absolute inset-0 bg-gradient-to-t from-black/95 via-black/65 ${open ? "to-transparent" : "to-black/30"}`}
            />
            <span aria-hidden="true" className={`absolute inset-x-0 bottom-0 h-1.5 ${open ? "bg-brand" : "bg-transparent"}`} />
            <div className="absolute inset-x-0 bottom-0 p-4 xl:p-7">
              <p aria-hidden="true" className="text-sm font-bold tracking-widest text-white/70">
                {String(i + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-1 text-lg leading-tight font-bold xl:text-2xl">
                <button
                  type="button"
                  aria-expanded={open}
                  onClick={() => setActive(i)}
                  className="cursor-pointer text-left after:absolute after:inset-0 focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:-outline-offset-4 focus-visible:after:outline-white"
                >
                  {s.title}
                </button>
              </h3>
              {/* The fixed width keeps the text from re-wrapping while the panel grows. */}
              <div
                className={`grid w-[min(24rem,calc(100vw-4rem))] transition-all duration-500 motion-reduce:transition-none ${
                  open ? "visible grid-rows-[1fr] opacity-100 delay-150" : "invisible grid-rows-[0fr] opacity-0"
                }`}
              >
                <div className="overflow-hidden">
                  <p className="mt-3 text-[0.9375rem] leading-relaxed text-white/85">{s.short}</p>
                  <ul className="mt-4 space-y-2 text-sm">
                    {s.points.slice(0, 4).map((point) => (
                      <li key={point} className="flex items-baseline gap-3">
                        <span aria-hidden="true" className="size-1.5 shrink-0 -translate-y-0.5 bg-brand" />
                        {point}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={`/services/${s.slug}`}
                    className="mt-6 flex items-center gap-4 text-sm font-bold uppercase after:absolute after:inset-0 after:z-10"
                  >
                    <span>
                      Learn more<span className="sr-only"> about {s.title}</span>
                    </span>
                    <span className="flex size-11 items-center justify-center rounded-full bg-brand transition-colors group-hover:bg-white group-hover:text-ink">
                      <ArrowUpRight className="size-4" />
                    </span>
                  </Link>
                </div>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
