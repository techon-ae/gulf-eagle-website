import Link from "next/link";
import { brochure, company, mainNav } from "@/content/site";
import { SiteImage } from "@/components/ui/SiteImage";
import { ArrowUpRight, Download } from "@/components/ui/icons";
import { getBrochure } from "@/lib/data/settings";
import { CurrentYear } from "./CurrentYear";

export async function Footer() {
  const file = await getBrochure();
  const services = mainNav.find((n) => n.href === "/services")?.children ?? [];
  const columns = [
    {
      title: "Company",
      links: [
        { label: "Home", href: "/" },
        { label: "About", href: "/about" },
        { label: "Projects", href: "/projects" },
        { label: "Careers", href: "/careers" },
      ],
    },
    { title: "Services", links: services },
    {
      title: "Help",
      links: [
        { label: "Contact", href: "/contact" },
        { label: "HSE & Quality", href: "/about/hse-quality" },
        { label: "Privacy Policy", href: "/privacy-policy" },
      ],
    },
  ];
  return (
    <footer className="font-figma overflow-hidden border-t-4 border-brand bg-ink text-white">
      <div className="container-site pt-16 lg:px-24 lg:pt-24">
        <div className="flex flex-wrap items-end justify-between gap-10 border-b border-white/20 pb-12">
          <div>
            <p className="text-sm font-bold tracking-widest text-brand uppercase">Start a project</p>
            <a href={company.phoneHref} className="mt-3 block text-4xl font-bold hover:text-brand lg:text-6xl">
              {company.phone}
            </a>
            <a href={`mailto:${company.email}`} className="mt-2 block text-lg text-white/70 hover:text-white">
              {company.email}
            </a>
          </div>
          <Link href="/contact" className="inline-flex items-center gap-3 bg-brand-dark px-8 py-5 text-sm font-bold tracking-widest uppercase transition-colors hover:bg-white hover:text-ink">
            Request a quote
            <ArrowUpRight className="size-4" />
          </Link>
        </div>

        <div className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr]">
          <div>
            <div className="inline-block bg-white px-3 py-2">
              <SiteImage name="brand-gec-logo" sizes="280px" className="h-10 w-auto" />
            </div>
            <address className="mt-6 text-sm leading-relaxed text-white/70 not-italic">
              {company.tagline}
              <br />
              {company.streetAddress}
              <br />
              {company.poBox}, {company.city}, {company.country}
            </address>
            <a href={file.href} download className="mt-6 inline-flex items-center gap-2 text-sm underline underline-offset-4 hover:text-brand">
              <Download className="size-4" />
              {brochure.label} (PDF, {file.size})
            </a>
          </div>
          {columns.map((c) => (
            <nav key={c.title} aria-label={c.title}>
              <h2 className="text-xs font-bold tracking-widest text-white/50 uppercase">{c.title}</h2>
              <ul className="mt-5 grid gap-3 text-[0.9375rem]">
                {c.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="hover:text-brand">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <p className="border-t border-white/20 py-6 text-xs text-white/60">
          © <CurrentYear /> {company.name}. All rights reserved.
        </p>
        <p aria-hidden="true" className="-mb-[0.2em] text-center text-[13vw] leading-none font-bold whitespace-nowrap text-white/[0.07] uppercase xl:text-[11.5rem]">
          Gulf Eagle
        </p>
      </div>
    </footer>
  );
}
