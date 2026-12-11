import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { ArrowUpRight } from "./icons";

type Variant = "dark" | "light" | "brand";

const pill: Record<Variant, string> = {
  dark: "bg-ink text-white hover:bg-brand",
  light: "bg-white text-ink hover:bg-brand hover:text-white",
  brand: "bg-brand text-white hover:bg-ink",
};

const pillBase =
  "inline-flex min-h-12 items-center justify-center gap-3 rounded-full px-8 py-3 text-base font-medium transition-colors duration-200";

/** Black pill button with arrow ("Start project", "Submit"). */
export function PillLink({
  href,
  children,
  variant = "dark",
  arrow = true,
  className = "",
  ...rest
}: ComponentProps<typeof Link> & { variant?: Variant; arrow?: boolean; children: ReactNode }) {
  return (
    <Link href={href} className={`${pillBase} ${pill[variant]} ${className}`} {...rest}>
      {children}
      {arrow && <ArrowUpRight className="size-3.5" />}
    </Link>
  );
}

export function PillButton({
  children,
  variant = "dark",
  arrow = true,
  className = "",
  ...rest
}: ComponentProps<"button"> & { variant?: Variant; arrow?: boolean }) {
  return (
    <button className={`${pillBase} ${pill[variant]} disabled:opacity-60 ${className}`} {...rest}>
      {children}
      {arrow && <ArrowUpRight className="size-3.5" />}
    </button>
  );
}

/** Square arrow button that sits inside a card notch. */
export function SquareArrow({
  href,
  label,
  tone = "dark",
  size = "md",
}: {
  href: string;
  label: string;
  tone?: "dark" | "brand";
  size?: "sm" | "md" | "lg";
}) {
  const dims = { sm: "size-12", md: "size-[70px]", lg: "size-20 sm:size-[134px]" }[size];
  const icon = { sm: "size-4", md: "size-5", lg: "size-6 sm:size-7" }[size];
  const color = tone === "dark" ? "bg-ink hover:bg-brand" : "bg-brand hover:bg-white hover:text-brand";
  return (
    <Link
      href={href}
      aria-label={label}
      className={`flex ${dims} items-center justify-center rounded-btn text-white transition-colors duration-200 ${color}`}
    >
      <ArrowUpRight className={icon} />
    </Link>
  );
}

/** Underlined text link ("Learn more", "Get a free consultation"). */
export function TextLink({ className = "", ...p }: ComponentProps<typeof Link>) {
  return (
    <Link
      className={`underline decoration-1 underline-offset-4 transition-colors hover:text-brand ${className}`}
      {...p}
    />
  );
}
