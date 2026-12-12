import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Gallery } from "@/components/gallery/Gallery";
import { CtaBand } from "@/components/home/CtaBand";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { ServiceIcon } from "@/components/ui/icons";
import { SiteImage } from "@/components/ui/SiteImage";
import { services } from "@/content/pages";
import { getServices } from "@/lib/data/settings";
import { SITE_URL } from "@/content/site";
import { toGalleryItems } from "@/lib/gallery";
import { images } from "@/lib/images.generated";
import { absoluteUrl, pageMetadata } from "@/lib/seo";

/** Dynamic params stay allowed to block; keeps regeneration working after admin edits. */
export const instant = false;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const s = (await getServices()).find((x) => x.slug === slug);
  if (!s) return {};
  return pageMetadata({ title: s.title, description: s.short, path: `/services/${s.slug}` });
}

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const all = await getServices();
  const service = all.find((x) => x.slug === slug);
  if (!service) notFound();
  const single = service.lists?.length === 1;
  const others = all.filter((s) => s.slug !== service.slug);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: service.title,
          description: service.short,
          serviceType: service.title,
          areaServed: { "@type": "Country", name: "United Arab Emirates" },
          provider: { "@id": `${SITE_URL}/#organization` },
          image: absoluteUrl(images[service.image].src),
          url: absoluteUrl(`/services/${service.slug}`),
        }}
      />
      <Breadcrumbs
        items={[
          { name: "Services", path: "/services" },
          { name: service.title, path: `/services/${service.slug}` },
        ]}
      />
      <header className="container-site grid gap-10 pt-10 pb-16 lg:grid-cols-[1fr_minmax(0,560px)] lg:items-center lg:gap-16 lg:pt-16">
        <div>
          <ServiceIcon name={service.icon} className="size-16 text-brand-dark" />
          <h1 className="mt-6 text-[2.5rem] leading-[1.15] font-bold sm:text-5xl lg:text-[4.25rem] lg:leading-[1.2]">
            {service.title}
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">{service.short}</p>
        </div>
        <div className="relative aspect-[560/420] overflow-hidden rounded-card bg-surface">
          <SiteImage name={service.image} fill preload sizes="(min-width: 1024px) 560px, 100vw" className="object-cover" />
        </div>
      </header>

      <section aria-labelledby="overview-heading" className="container-site py-10">
        <div className="relative rounded-card bg-surface px-6 pt-16 pb-12 sm:px-10 lg:px-14 lg:pt-20 lg:pb-16">
          <div className="notch-tl">
            <h2 id="overview-heading" className="pt-1 pr-2 font-sans text-[0.9375rem] font-normal tracking-normal text-brand-dark">
              Overview
            </h2>
          </div>
          <div className="grid max-w-5xl gap-6 text-xl leading-relaxed lg:text-2xl lg:leading-relaxed">
            {service.intro.map((p) => (
              <p key={p.slice(0, 20)}>{p}</p>
            ))}
          </div>
        </div>
      </section>

      {service.lists && (
        <section data-aos="fade-up" aria-label={`${service.title} details`} className={`container-site grid gap-6 py-10 ${single ? "" : "md:grid-cols-2 xl:grid-cols-3"}`}>
          {service.lists.map((l, i) => (
            <div key={l.title} className={`rounded-card p-8 ${i === 0 ? "bg-brand text-white" : "bg-surface"}`}>
              <h2 className="font-sans text-2xl font-semibold tracking-normal">{l.title}</h2>
              <ul className={`mt-6 grid gap-x-10 gap-y-3 ${single ? "sm:grid-cols-2 lg:grid-cols-3" : ""}`}>
                {l.items.map((it) => (
                  <li key={it} className="flex gap-3">
                    <span aria-hidden="true" className={`mt-2.5 size-2 shrink-0 rounded-full ${i === 0 ? "bg-white" : "bg-brand"}`} />
                    <span>{it}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </section>
      )}

      {service.gallery.length > 0 && (
        <section data-aos="fade-up" aria-labelledby="gallery-heading" className="container-site py-16">
          <h2 id="gallery-heading" className="text-[2rem] font-bold lg:text-5xl">
            Our work
          </h2>
          <div className="mt-10">
            <Gallery items={toGalleryItems(service.gallery)} />
          </div>
        </section>
      )}

      <nav aria-labelledby="other-heading" className="container-site py-10">
        <h2 id="other-heading" className="text-2xl font-bold">
          Other core construction services
        </h2>
        <ul className="mt-6 flex flex-wrap gap-3">
          {others.map((o) => (
            <li key={o.slug}>
              <Link
                href={`/services/${o.slug}`}
                className="inline-flex min-h-12 items-center gap-3 rounded-full bg-surface px-6 transition-colors hover:bg-brand hover:text-white"
              >
                <ServiceIcon name={o.icon} className="size-5" />
                {o.title}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <CtaBand title={`Talk to us about ${service.title}`} text="Send us your requirements and our team will get back to you." />
    </>
  );
}
