"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { mainNav } from "@/content/site";
import { SiteImage } from "@/components/ui/SiteImage";
import { ChevronDown, Close, Menu } from "@/components/ui/icons";

export function Header() {
  const pathname = usePathname();
  // The menu is tied to the path it was opened on, so navigating closes it.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;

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
    <header className="sticky top-0 z-40 bg-white/95 shadow-[0_4px_24px_rgba(0,0,0,0.04)] backdrop-blur">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>
      <div className="container-site flex h-20 items-center justify-between gap-6 lg:h-[104px]">
        <Link href="/" className="shrink-0" aria-label="Gulf Eagle Contracting, home">
          <SiteImage name="brand-gec-logo" sizes="280px" className="h-11 w-auto lg:h-[58px]" preload />
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-6 text-[0.9375rem]">
            {mainNav.map((item) => (
              <li key={item.href} className="group relative">
                <Link
                  href={item.href}
                  className={`flex items-center gap-1 py-3 transition-colors hover:text-brand ${
                    isActive(item.href) ? "text-brand-dark" : ""
                  }`}
                  aria-current={pathname === item.href ? "page" : undefined}
                >
                  {item.label}
                  {item.children && <ChevronDown className="size-3.5" />}
                </Link>
                {item.children && (
                  <ul className="invisible absolute top-full left-1/2 w-60 -translate-x-1/2 rounded-tile bg-white p-2 opacity-0 shadow-[0_16px_40px_rgba(0,0,0,0.12)] transition-all duration-150 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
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
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/contact"
            className="hidden min-h-11 items-center rounded-full bg-ink px-8 text-[0.9375rem] font-medium text-white transition-colors hover:bg-brand sm:inline-flex"
          >
            Contact
          </Link>
          <button
            type="button"
            className="flex size-11 items-center justify-center rounded-btn bg-surface lg:hidden"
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
          className="fixed inset-x-0 top-20 bottom-0 overflow-y-auto bg-white px-4 pb-10 lg:hidden"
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
