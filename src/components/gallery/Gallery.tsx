"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowUpRight, Close } from "@/components/ui/icons";

export type GalleryItem = { src: string; alt: string; width: number; height: number; blurDataURL?: string };

/** Image grid with an accessible lightbox (native <dialog>, keyboard arrows, Escape to close). */
export function Gallery({ items }: { items: GalleryItem[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);

  const openAt = (i: number) => {
    setIndex(i);
    dialog.current?.showModal();
  };
  const step = useCallback((d: number) => setIndex((i) => (i + d + items.length) % items.length), [items.length]);

  useEffect(() => {
    const el = dialog.current;
    if (!el) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    el.addEventListener("keydown", onKey);
    return () => el.removeEventListener("keydown", onKey);
  }, [step]);

  if (!items.length) return null;
  const current = items[index];

  return (
    <>
      <ul className="grid grid-cols-2 gap-4 md:grid-cols-3">
        {items.map((it, i) => (
          <li key={it.src} className={i === 0 && items.length > 2 && items.length % 3 === 0 ? "col-span-2 row-span-2" : ""}>
            <button
              type="button"
              onClick={() => openAt(i)}
              className="group relative block aspect-[4/3] h-full w-full overflow-hidden rounded-tile bg-surface"
              aria-label={`Open image ${i + 1} of ${items.length}: ${it.alt}`}
            >
              <Image
                src={it.src}
                alt={it.alt}
                fill
                sizes={i === 0 ? "(min-width: 768px) 66vw, 100vw" : "(min-width: 768px) 33vw, 50vw"}
                className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                {...(it.blurDataURL ? { placeholder: "blur" as const, blurDataURL: it.blurDataURL } : {})}
              />
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        aria-label="Image viewer"
        className="m-auto max-h-none max-w-none bg-transparent p-0 backdrop:bg-black/90"
        onClick={(e) => e.target === dialog.current && dialog.current?.close()}
      >
        <div className="relative flex h-dvh w-screen items-center justify-center p-4 sm:p-16">
          <Image
            src={current.src}
            alt={current.alt}
            width={current.width}
            height={current.height}
            sizes="100vw"
            className="max-h-full w-auto max-w-full rounded-xl object-contain"
          />
          <p className="absolute inset-x-0 bottom-4 text-center text-sm text-white/80">
            {index + 1} / {items.length} · {current.alt}
          </p>
          <button
            type="button"
            onClick={() => dialog.current?.close()}
            className="absolute top-4 right-4 flex size-12 items-center justify-center rounded-btn bg-white text-ink"
            aria-label="Close image viewer"
          >
            <Close className="size-6" />
          </button>
          {items.length > 1 && (
            <>
              <button
                type="button"
                onClick={() => step(-1)}
                className="absolute top-1/2 left-4 flex size-12 -translate-y-1/2 items-center justify-center rounded-btn bg-brand text-white"
                aria-label="Previous image"
              >
                <ArrowUpRight className="size-5 -rotate-135" />
              </button>
              <button
                type="button"
                onClick={() => step(1)}
                className="absolute top-1/2 right-4 flex size-12 -translate-y-1/2 items-center justify-center rounded-btn bg-brand text-white"
                aria-label="Next image"
              >
                <ArrowUpRight className="size-5 rotate-45" />
              </button>
            </>
          )}
        </div>
      </dialog>
    </>
  );
}
