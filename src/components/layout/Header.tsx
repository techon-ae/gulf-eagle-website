"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, useSyncExternalStore } from "react";
import { company, mainNav } from "@/content/site";
import { SiteImage } from "@/components/ui/SiteImage";
import { ChevronDown, ChevronsRight, Close, Mail, Menu, Pin } from "@/components/ui/icons";

const subscribeScroll = (onChange: () => void) => {
  window.addEventListener("scroll", onChange, { passive: true });
  return () => window.removeEventListener("scroll", onChange);
};

export function Header() {
  const pathname = usePathname();
  // The menu is tied to the path it was opened on, so navigating closes it.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;
  const scrolled = useSyncExternalStore(subscribeScroll, () => window.scrollY > 10, () => false);
  // On the landing page the header floats over the hero photo until the user scrolls.
  const overlay = pathname === "/" && !scrolled && !open;

  // Lock page scroll while the mobile menu is open.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href.split("?")[0]);

  return (
    <header
      className={`font-figma sticky top-0 z-40 transition-colors duration-200 ${
        overlay ? "bg-transparent" : "bg-white/95 shadow-[0_4px_24px_rgba(0,0,0,0.04)] backdrop-blur"
      }`}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>
      <div className="container-site hidden h-9 items-end justify-end lg:flex">
        <p className="flex h-8 items-center gap-10 rounded-t-tile bg-night px-7 text-xs text-white">
          <span className="flex items-center gap-2">
            <Pin className="size-3.5 text-brand" />
            {company.city}, {company.country}
          </span>
          <a href={`mailto:${company.email}`} className="flex items-center gap-2 hover:underline">
            <Mail className="size-3.5 text-brand" />
            {company.email}
          </a>
        </p>
      </div>
      <div className="container-site flex h-20 items-center justify-between gap-6 lg:h-[77px] lg:pb-[5px]">
        <Link href="/" className="shrink-0" aria-label="Gulf Eagle Contracting, home">
          <SiteImage name="brand-gec-logo" sizes="280px" className="h-11 w-auto xl:h-[58px]" preload />
        </Link>

        <nav
          aria-label="Main"
          className="hidden h-[72px] items-center gap-6 rounded-l-full bg-brand-dark pl-6 text-white lg:flex xl:gap-10 xl:pl-10"
        >
          <ul className="flex items-center gap-4 text-sm font-semibold xl:gap-8 xl:text-[0.9375rem]">
            {mainNav.map((item) => (
              <li key={item.href} className="group relative">
                <Link
                  href={item.href}
                  className={`flex items-center gap-1 py-3 whitespace-nowrap underline-offset-8 hover:underline focus-visible:outline-white ${
                    isActive(item.href) ? "underline decoration-2" : ""
                  }`}
                  aria-current={pathname === item.href ? "page" : undefined}
                >
                  {item.label}
                  {item.children && <ChevronDown className="size-3.5" />}
                </Link>
                {item.children && (
                  <ul className="invisible absolute top-full left-1/2 w-60 -translate-x-1/2 rounded-tile bg-white p-2 font-normal text-ink opacity-0 shadow-[0_16px_40px_rgba(0,0,0,0.12)] transition-all duration-150 group-has-focus-visible:visible group-has-focus-visible:opacity-100 group-hover:visible group-hover:opacity-100">
                    {item.children.map((c) => (
                      <li key={c.href}>
                        <Link
                          href={c.href}
                          className="block rounded-xl px-4 py-2.5 text-sm transition-colors hover:bg-surface hover:text-brand"
                        >
                          {c.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
          <Link
            href="/contact"
            className="flex h-full items-center gap-2 bg-ink px-5 text-sm font-bold whitespace-nowrap uppercase transition-colors hover:bg-brand focus-visible:-outline-offset-4 focus-visible:outline-white xl:px-8"
          >
            Get a quote
            <ChevronsRight className="size-3.5" />
          </Link>
        </nav>

        <div className="flex items-center gap-2 lg:hidden">
          <Link
            href="/contact"
            className="hidden min-h-11 items-center rounded-full bg-ink px-8 text-[0.9375rem] font-medium text-white transition-colors hover:bg-brand sm:inline-flex"
          >
            Contact
          </Link>
          <button
            type="button"
            className="flex size-11 items-center justify-center rounded-btn bg-surface"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpenOn(open ? null : pathname)}
          >
            {open ? <Close className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="absolute inset-x-0 top-full h-[calc(100dvh-5rem)] overflow-y-auto overscroll-contain bg-white px-4 pb-10 lg:hidden"
        >
          <ul className="divide-y divide-line">
            {mainNav.map((item) => (
              <li key={item.href} className="py-3">
                <Link href={item.href} className="block py-2 text-xl font-semibold">
                  {item.label}
                </Link>
                {item.children && (
                  <ul className="mt-1 grid gap-1 pl-3">
                    {item.children.map((c) => (
                      <li key={c.href}>
                        <Link href={c.href} className="block py-2 text-muted">
                          {c.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
