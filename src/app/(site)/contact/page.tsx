import type { Metadata } from "next";
import { ContactSection } from "@/components/home/ContactSection";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { Mail, Phone, Pin } from "@/components/ui/icons";
import { company } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Contact Us",
  description:
    "Contact Gulf Eagle Contracting in Abu Dhabi: +971 2 449 1300, gecgulf@eim.ae. Head office and ICAD factory details.",
  path: "/contact",
});

function OfficeCard({
  title,
  lines,
  phone,
  phoneHref,
  fax,
  email,
  tone,
}: {
  title: string;
  lines: string[];
  phone: string;
  phoneHref: string;
  fax: string;
  email: string;
  tone: "grey" | "dark";
}) {
  const dark = tone === "dark";
  return (
    <section className={`rounded-card p-8 lg:p-10 ${dark ? "bg-ink text-white" : "bg-surface"}`}>
      <h2 className="font-sans text-2xl font-semibold tracking-normal">{title}</h2>
      <address className={`mt-6 grid gap-4 not-italic ${dark ? "text-white/80" : "text-muted"}`}>
        <span className="flex gap-3">
          <Pin className="mt-0.5 size-5 shrink-0 text-brand" />
          <span>
            {lines.map((l) => (
              <span key={l} className="block">
                {l}
              </span>
            ))}
          </span>
        </span>
        <a href={phoneHref} className="flex gap-3 hover:text-brand">
          <Phone className="size-5 shrink-0 text-brand" /> Tel {phone}
        </a>
        <span className="pl-8">Fax {fax}</span>
        <a href={`mailto:${email}`} className="flex gap-3 hover:text-brand">
          <Mail className="size-5 shrink-0 text-brand" /> {email}
        </a>
      </address>
    </section>
  );
}

export default function ContactPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Contact", path: "/contact" }]} />
      <ContactSection
        headingLevel="h1"
        title="Let's build something great together!"
        intro="Get in touch with us for a consultation or quote on your next project. Our team replies within one working day."
      />
      <div className="container-site grid gap-6 pb-10 md:grid-cols-2">
        <OfficeCard
          title="Abu Dhabi Office"
          lines={[...(company.streetAddress ? [company.streetAddress] : []), company.poBox, `${company.city}, ${company.country}`]}
          phone={company.phone}
          phoneHref={company.phoneHref}
          fax={company.fax}
          email={company.email}
          tone="dark"
        />
        <OfficeCard
          title={company.factory.name}
          lines={[company.factory.location, company.country]}
          phone={company.factory.phone}
          phoneHref={company.factory.phoneHref}
          fax={company.factory.fax}
          email={company.factory.email}
          tone="grey"
        />
      </div>
      {company.mapEmbedUrl && (
        <section data-aos="fade-up" aria-label="Map" className="container-site pb-16">
          <iframe
            title="Gulf Eagle Contracting office location"
            src={company.mapEmbedUrl}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-[420px] w-full rounded-card border-0"
          />
        </section>
      )}
    </>
  );
}
