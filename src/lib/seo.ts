import type { Metadata } from "next";
import { SITE_URL, company } from "@/content/site";

const DEFAULT_OG = "/og/gec-default.jpg";

/** Builds page metadata with canonical URL, Open Graph and Twitter cards. */
export function pageMetadata({
  title,
  description,
  path,
  image = DEFAULT_OG,
  noindex = false,
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
  noindex?: boolean;
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: company.shortName,
      title,
      description,
      url: path,
      locale: "en_AE",
      images: [{ url: image, width: 1200, height: 630, alt: title }],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
    ...(noindex ? { robots: { index: false, follow: false } } : {}),
  };
}

export const absoluteUrl = (path: string) => `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "GeneralContractor",
    "@id": `${SITE_URL}/#organization`,
    name: company.name,
    alternateName: [company.shortName, company.arabicName, "GEC"],
    url: SITE_URL,
    logo: absoluteUrl("/images/brand/gec-logo.webp"),
    image: absoluteUrl(DEFAULT_OG),
    telephone: company.phone,
    faxNumber: company.fax,
    email: company.email,
    foundingDate: String(company.foundingYear),
    address: {
      "@type": "PostalAddress",
      postOfficeBoxNumber: company.poBox.replace(/\D/g, ""),
      ...(company.streetAddress ? { streetAddress: company.streetAddress } : {}),
      addressLocality: company.city,
      addressCountry: company.countryCode,
    },
    areaServed: { "@type": "Country", name: "United Arab Emirates" },
    sameAs: company.social.map((s) => s.href),
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: absoluteUrl(it.path),
    })),
  };
}
