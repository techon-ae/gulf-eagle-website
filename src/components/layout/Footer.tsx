import Link from "next/link";
import { brochure, company, footerNav } from "@/content/site";
import { SiteImage } from "@/components/ui/SiteImage";
import { Download } from "@/components/ui/icons";
import { getBrochure } from "@/lib/data/settings";
import { CurrentYear } from "./CurrentYear";

export async function Footer() {
  const file = await getBrochure();
  return (
    <footer className="px-2 pb-2 sm:px-4 lg:px-7">
      <div className="relative rounded-card bg-ink text-white">
        <div className="container-site grid gap-10 pt-16 pb-24 lg:grid-cols-[1fr_auto] lg:pt-24 lg:pb-16">
          <div>
            <p className="text-lg">{company.tagline}</p>
            <div className="mt-8 inline-block rounded-lg bg-white/95 px-3 py-2">
              <SiteImage name="brand-gec-logo" sizes="280px" className="h-12 w-auto" />
            </div>
            <address className="mt-8 grid gap-1 text-sm not-italic text-white/70">
              <span>
                {company.poBox}, {company.city}, {company.country}
              </span>
              <a href={company.phoneHref} className="hover:text-white">
                Tel {company.phone}
              </a>
              <a href={`mailto:${company.email}`} className="hover:text-white">
                {company.email}
              </a>
            </address>
          </div>
          <div className="flex flex-col justify-between gap-10 lg:items-end">
            <nav aria-label="Footer">
              <ul className="flex flex-wrap gap-x-10 gap-y-3 text-[0.9375rem] lg:justify-end">
                {footerNav.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="transition-colors hover:text-brand">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <a
              href={file.href}
              className="inline-flex items-center gap-2 text-sm text-white/80 underline-offset-4 hover:text-white hover:underline"
              download
            >
              <Download className="size-4" />
              {brochure.label} (PDF, {file.size})
            </a>
            <p className="max-w-xs text-sm text-white/80 lg:text-right">
              Copyright © <CurrentYear /> <strong className="font-semibold text-white">GULF EAGLE CONTRACTING CO.</strong>{" "}
              | All Rights Reserved
            </p>
          </div>
        </div>

        {company.social.length > 0 && (
          <div className="notch flex gap-3 [--notch-bg:#fff]">
            {company.social.map((s) => (
              <a
                key={s.href}
                href={s.href}
                aria-label={s.label}
                className="flex size-11 items-center justify-center rounded-btn bg-ink text-white hover:bg-brand"
              >
                {s.label[0]}
              </a>
            ))}
          </div>
        )}
      </div>
    </footer>
  );
}
