import type { ReactNode } from "react";
import type { ImageKey } from "@/lib/images.generated";
import { SiteImage } from "./SiteImage";

/** Section heading in the Figma style: large Plus Jakarta Sans, optional 2-line break. */
export function SectionTitle({
  lines,
  as: Tag = "h2",
  className = "",
  id,
}: {
  lines: string | string[];
  as?: "h1" | "h2";
  className?: string;
  id?: string;
}) {
  const arr = Array.isArray(lines) ? lines : [lines];
  return (
    <Tag
      id={id}
      className={`text-[2rem] leading-[1.2] font-bold sm:text-[2.5rem] lg:text-5xl lg:leading-[1.25] ${className}`}
    >
      {arr.map((l, i) => (
        <span key={i} className="block">
          {l}
        </span>
      ))}
    </Tag>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="text-[0.9375rem] text-brand-dark">{children}</p>;
}

/** Simple page header used on inner pages (derived from the Home hero type scale). */
export function PageHeader({
  eyebrow,
  title,
  intro,
  image,
  imagePosition = "center",
  children,
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
  /** Wide banner photo shown under the heading. */
  image?: ImageKey;
  imagePosition?: string;
  children?: ReactNode;
}) {
  return (
    <header className="container-site pt-6 pb-8 lg:pt-8 lg:pb-10">
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <h1 className="mt-2 max-w-4xl text-3xl leading-[1.15] font-bold sm:text-4xl lg:text-5xl">
        {title}
      </h1>
      {intro && <p className="mt-3 max-w-2xl text-lg leading-relaxed text-muted">{intro}</p>}
      {children}
      {image && (
        <div className="relative mt-6 aspect-[16/9] overflow-hidden rounded-card bg-surface sm:aspect-[3/1] lg:mt-8 lg:aspect-[4/1]">
          <SiteImage
            name={image}
            fill
            preload
            sizes="(min-width: 1400px) 1364px, 100vw"
            className="object-cover"
            style={{ objectPosition: imagePosition }}
          />
        </div>
      )}
    </header>
  );
}
