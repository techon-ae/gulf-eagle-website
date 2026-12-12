import Link from "next/link";
import { ArrowUpRight } from "@/components/ui/icons";
import { SiteImage } from "@/components/ui/SiteImage";

type Item = { title: string; body: string };

/** Wide photo with an overlapping headline block, then four ruled columns. */
export function WhyTrust({ items }: { items: Item[] }) {
  return (
    <section aria-labelledby="why-heading" className="py-20 lg:py-32">
      <div className="container-site lg:px-24">
        <div data-aos="fade-up" className="relative aspect-[4/3] bg-surface sm:aspect-[21/9]">
          <SiteImage name="stock-site-briefing" fill sizes="(min-width: 1400px) 1200px, 100vw" className="object-cover" />
        </div>
        <div data-aos="fade-up" className="relative -mt-10 mr-6 bg-white pt-8 pr-8 sm:-mt-24 sm:mr-[30%]">
          <h2 id="why-heading" className="text-4xl leading-[1.05] font-bold uppercase lg:text-6xl">
            Why clients <span className="text-brand">trust us</span>
          </h2>
        </div>

        <ul className="mt-14 grid gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((it, i) => (
            <li key={it.title} data-aos="fade-up" data-aos-delay={i * 100} className="border-l border-ink/15 pr-6 pl-6">
              <span aria-hidden="true" className="block h-1 w-10 bg-brand" />
              <h3 className="mt-5 text-lg leading-snug font-bold">{it.title}</h3>
              <p className="mt-3 text-[0.9375rem] leading-relaxed text-muted">{it.body}</p>
            </li>
          ))}
        </ul>
        <Link href="/about" className="mt-12 inline-flex items-center gap-3 border-b-2 border-brand pb-2 text-sm font-bold tracking-widest uppercase hover:text-brand-dark">
          About the company
          <ArrowUpRight className="size-4" />
        </Link>
      </div>
    </section>
  );
}
