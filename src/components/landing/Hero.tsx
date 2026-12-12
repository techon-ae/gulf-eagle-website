import Link from "next/link";
import { ChevronsRight } from "@/components/ui/icons";
import { SiteImage } from "@/components/ui/SiteImage";

/** Full-bleed photo hero. Slides up under the transparent header. */
export function Hero() {
  return (
    <section className="relative -mt-20 flex min-h-[600px] items-center overflow-hidden bg-night lg:-mt-[124px] lg:min-h-[720px]">
      <SiteImage name="stock-site-workers-rebar" fill preload sizes="100vw" className="object-cover object-[65%_center]" />
      <div aria-hidden="true" className="absolute inset-0 bg-linear-to-r from-black/75 via-black/45 to-transparent" />
      {/* Light fade so the dark logo stays readable over the photo. */}
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-44 bg-linear-to-b from-white via-white/70 to-transparent" />

      <div className="container-site relative pt-36 pb-16 lg:pt-44">
        <div className="max-w-xl lg:pl-20">
          <p className="text-sm font-semibold tracking-wide text-white uppercase">Welcome to Gulf Eagle Contracting</p>
          <h1 className="mt-4 text-[2.5rem] leading-[1.08] font-bold text-white sm:text-6xl">
            We are building the UAE since 1994
          </h1>
          <Link href="/contact" className="group mt-12 inline-flex h-11 items-stretch text-xs font-bold text-white uppercase">
            <span className="flex items-center bg-brand-dark px-7 transition-colors group-hover:bg-ink">
              Get started
            </span>
            <span className="flex w-10 items-center justify-center bg-night [clip-path:polygon(0_0,75%_0,100%_100%,25%_100%)] -ml-2">
              <ChevronsRight className="size-4" />
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
