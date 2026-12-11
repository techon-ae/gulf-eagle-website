import Link from "next/link";
import type { Service } from "@/content/pages";
import { ArrowUpRight, ServiceIcon } from "@/components/ui/icons";

/** Figma expertise card. The first card is red (highlight), others grey; hover turns any card red. */
export function ServiceCard({
  service,
  highlight = false,
  headingLevel: H = "h3",
}: {
  service: Service;
  highlight?: boolean;
  headingLevel?: "h2" | "h3";
}) {
  return (
    <article
      className={`group relative flex min-h-[22rem] flex-col rounded-card p-7 pb-8 transition-colors duration-300 ${
        highlight ? "bg-brand" : "bg-surface hover:bg-brand"
      }`}
    >
      <ServiceIcon name={service.icon} className="size-14 lg:size-[72px]" />
      <H className="mt-8 font-sans text-2xl font-semibold tracking-normal lg:text-[1.75rem]">{service.title}</H>
      <p
        className={`mt-4 leading-relaxed transition-colors ${highlight ? "text-ink" : "text-muted group-hover:text-ink/80"}`}
      >
        {service.short}
      </p>
      <Link
        href={`/services/${service.slug}`}
        className="mt-auto self-start pt-8 underline decoration-1 underline-offset-4 after:absolute after:inset-0"
      >
        Learn more<span className="sr-only"> about {service.title}</span>
      </Link>
      <div className="notch">
        <span className="flex size-[70px] items-center justify-center rounded-btn bg-ink text-white">
          <ArrowUpRight className="size-5" />
        </span>
      </div>
    </article>
  );
}
