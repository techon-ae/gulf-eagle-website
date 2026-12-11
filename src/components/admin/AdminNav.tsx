"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const items = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/projects", label: "Projects" },
  { href: "/admin/careers", label: "Careers" },
  { href: "/admin/applications", label: "Applications" },
  { href: "/admin/inquiries", label: "Inquiries" },
  { href: "/admin/settings", label: "Settings" },
];

export function AdminNav() {
  const path = usePathname();
  return (
    <nav aria-label="Admin" className="overflow-x-auto px-2 pb-3 lg:px-4">
      <ul className="flex gap-1 lg:flex-col">
        {items.map((i) => {
          const active = i.href === "/admin" ? path === "/admin" : path.startsWith(i.href);
          return (
            <li key={i.href}>
              <Link
                href={i.href}
                aria-current={active ? "page" : undefined}
                className={`block rounded-xl px-4 py-2.5 text-sm whitespace-nowrap transition-colors ${
                  active ? "bg-brand text-white" : "text-white/75 hover:bg-white/10 hover:text-white"
                }`}
              >
                {i.label}
              </Link>
            </li>
          );
        })}
        <li className="lg:mt-4">
          <Link href="/" className="block rounded-xl px-4 py-2.5 text-sm whitespace-nowrap text-white/50 hover:text-white">
            View website ↗
          </Link>
        </li>
      </ul>
    </nav>
  );
}
