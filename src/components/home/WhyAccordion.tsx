"use client";

import { useId, useState } from "react";
import { Close, Plus } from "@/components/ui/icons";

type Item = { title: string; body: string };

/** Figma "Why trust" accordion. One row open at a time; the open row turns red. */
export function WhyAccordion({ items }: { items: Item[] }) {
  const [open, setOpen] = useState(1);
  const base = useId();
  return (
    <ul className="grid gap-6">
      {items.map((it, i) => {
        const isOpen = open === i;
        const panelId = `${base}-panel-${i}`;
        return (
          <li
            key={it.title}
            className={`relative rounded-[2rem] transition-colors duration-300 ${isOpen ? "bg-brand" : "bg-surface"}`}
          >
            <h3 className="font-sans tracking-normal">
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? -1 : i)}
                className="flex w-full items-center justify-between gap-6 py-8 pr-[5.5rem] pl-8 text-left text-xl leading-snug sm:text-2xl lg:text-[1.75rem]"
              >
                {it.title}
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              hidden={!isOpen}
              className="-mt-3 px-8 pr-16 pb-10 text-lg leading-relaxed text-ink"
            >
              {it.body}
            </div>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-6 right-6 flex size-[46px] items-center justify-center rounded-btn bg-ink text-white ring-4 ring-white"
            >
              {isOpen ? <Close className="size-6" /> : <Plus className="size-6" />}
            </span>
          </li>
        );
      })}
    </ul>
  );
}
