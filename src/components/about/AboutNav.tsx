import Link from "next/link";

const links = [
  { href: "/about", label: "Profile" },
  { href: "/about/hse-quality", label: "HSE & Quality" },
  { href: "/about/chairmans-message", label: "Chairman's Message" },
];

/** Sub-navigation for the About section (pill tabs). */
export function AboutNav({ current }: { current: string }) {
  return (
    <nav aria-label="About section" className="container-site">
      <ul className="flex flex-wrap gap-3">
        {links.map((l) => (
          <li key={l.href}>
            <Link
              href={l.href}
              aria-current={l.href === current ? "page" : undefined}
              className={`inline-flex min-h-11 items-center rounded-full px-6 text-[0.9375rem] font-medium transition-colors ${
                l.href === current ? "bg-ink text-white" : "bg-surface hover:bg-brand hover:text-white"
              }`}
            >
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
