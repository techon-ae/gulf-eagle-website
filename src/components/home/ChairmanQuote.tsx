import Link from "next/link";
import { chairman } from "@/content/pages";
import { SiteImage } from "@/components/ui/SiteImage";

/*
 * Uses the Figma testimonial layout (image left, quote right) for the
 * Chairman's message, because no verified client testimonial exists yet.
 */
export function ChairmanQuote() {
  return (
    <section aria-labelledby="chairman-heading" className="container-site py-16 lg:py-24">
      <figure data-aos="fade-up" className="grid gap-8 rounded-card bg-surface p-4 sm:p-8 lg:grid-cols-[minmax(0,634px)_1fr] lg:gap-11">
        <div className="relative aspect-[634/504] overflow-hidden rounded-tile">
          <SiteImage
            name="site-tile-tower"
            fill
            sizes="(min-width: 1024px) 634px, 100vw"
            className="object-cover"
          />
        </div>
        <div className="flex flex-col py-4 lg:py-6 lg:pr-6">
          <p className="text-sm font-medium tracking-wide text-brand-dark uppercase">Chairman&apos;s message</p>
          <h2 id="chairman-heading" className="mt-auto pt-10 font-sans text-2xl font-bold tracking-normal lg:text-[1.75rem]">
            Excellent quality, every time.
          </h2>
          <blockquote className="mt-4 text-lg leading-relaxed text-muted">
            <p>{chairman.message[1]}</p>
          </blockquote>
          <figcaption className="mt-auto pt-10">
            <span className="block font-semibold">{chairman.name}</span>
            <span className="block text-[0.9375rem]">{chairman.role}, Gulf Eagle Contracting</span>
            <Link
              href="/about/chairmans-message"
              className="mt-4 inline-block text-[0.9375rem] underline underline-offset-4 hover:text-brand"
            >
              Read the full message
            </Link>
          </figcaption>
        </div>
      </figure>
    </section>
  );
}
