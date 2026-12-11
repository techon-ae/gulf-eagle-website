import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

/* Small, brand-consistent building blocks for the admin panel. */

export const inputCls =
  "mt-1.5 block w-full rounded-lg border border-line bg-white px-3.5 py-2.5 text-[0.9375rem] focus:border-brand focus:ring-2 focus:ring-brand/15 focus:outline-none aria-[invalid=true]:border-brand";

export function Field({
  label,
  htmlFor,
  error,
  hint,
  children,
  className = "",
}: {
  label: string;
  htmlFor: string;
  error?: string;
  hint?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <label htmlFor={htmlFor} className="text-sm font-medium">
        {label}
      </label>
      {children}
      {hint && !error && <p className="mt-1 text-xs text-muted">{hint}</p>}
      {error && (
        <p id={`${htmlFor}-error`} className="mt-1 text-xs font-medium text-brand-dark">
          {error}
        </p>
      )}
    </div>
  );
}

export function Card({ title, children, actions }: { title?: string; children: ReactNode; actions?: ReactNode }) {
  return (
    <section className="rounded-tile border border-line bg-white p-5 sm:p-6">
      {(title || actions) && (
        <div className="mb-4 flex items-center justify-between gap-4">
          {title && <h2 className="font-sans text-lg font-semibold tracking-normal">{title}</h2>}
          {actions}
        </div>
      )}
      {children}
    </section>
  );
}

export function PageTitle({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
      <h1 className="text-2xl font-bold sm:text-3xl">{title}</h1>
      {children && <div className="flex flex-wrap gap-2">{children}</div>}
    </div>
  );
}

const btn = {
  primary: "bg-ink text-white hover:bg-brand",
  brand: "bg-brand text-white hover:bg-brand-dark",
  ghost: "bg-surface text-ink hover:bg-line",
  danger: "bg-white text-brand-dark ring-1 ring-brand/40 hover:bg-brand hover:text-white",
};
export type BtnVariant = keyof typeof btn;
const btnBase =
  "inline-flex min-h-10 items-center justify-center gap-2 rounded-full px-5 text-sm font-medium transition-colors disabled:opacity-50";

export function Button({ variant = "primary", className = "", ...p }: ComponentProps<"button"> & { variant?: BtnVariant }) {
  return <button className={`${btnBase} ${btn[variant]} ${className}`} {...p} />;
}
export function ButtonLink({
  variant = "primary",
  className = "",
  ...p
}: ComponentProps<typeof Link> & { variant?: BtnVariant }) {
  return <Link className={`${btnBase} ${btn[variant]} ${className}`} {...p} />;
}

export function Badge({ children, tone = "grey" }: { children: ReactNode; tone?: "grey" | "red" | "green" | "dark" }) {
  const t = {
    grey: "bg-surface text-ink",
    red: "bg-brand/10 text-brand-dark",
    green: "bg-emerald-50 text-emerald-700",
    dark: "bg-ink text-white",
  }[tone];
  return <span className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${t}`}>{children}</span>;
}

export function EmptyState({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="rounded-tile border border-dashed border-line bg-white p-10 text-center">
      <p className="font-semibold">{title}</p>
      {children && <div className="mt-2 text-sm text-muted">{children}</div>}
    </div>
  );
}
