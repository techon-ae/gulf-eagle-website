import Link from "next/link";
import type { ReactNode } from "react";
import { ChevronsRight } from "@/components/ui/icons";

/** Square red button from the landing design. */
export function RedButton({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className="inline-flex min-h-12 items-center justify-center rounded-[3px] bg-brand-dark px-7 text-sm font-bold text-white uppercase transition-colors hover:bg-ink"
    >
      {children}
    </Link>
  );
}

/** Split "text | button" strip used under the cards and the project rows. */
export function CtaStrip({ text, href, label }: { text: string; href: string; label: string }) {
  return (
    <div className="mx-auto mt-12 flex w-fit max-w-full flex-col overflow-hidden rounded-r-2xl sm:flex-row">
      <p className="flex min-h-12 items-center justify-center border border-dashed border-line px-8 py-2 text-center text-sm text-brand-dark">
        {text}
      </p>
      <Link
        href={href}
        className="flex min-h-12 items-center justify-center gap-2 bg-brand-dark px-8 text-sm font-bold text-white transition-colors hover:bg-ink"
      >
        {label}
        <ChevronsRight className="size-3.5" />
      </Link>
    </div>
  );
}

export function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="mt-5 grid gap-3">
      {items.map((item) => (
        <li key={item} className="flex items-center gap-3 text-[0.9375rem] font-semibold">
          <span aria-hidden="true" className="relative size-2.5 shrink-0 rounded-full border-2 border-brand">
            <span className="absolute top-1/2 left-full h-0.5 w-1.5 -translate-y-1/2 bg-brand" />
          </span>
          {item}
        </li>
      ))}
    </ul>
  );
}
