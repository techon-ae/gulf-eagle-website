/**
 * Company facts and navigation. Sources: gecgulf.com and the official brochure
 * (see docs/CONTENT-AUDIT.md). Items marked TODO need confirmation from GEC.
 */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.gecgulf.com").replace(/\/$/, "");

export const company = {
  name: "Gulf Eagle Contracting Co. LLC",
  shortName: "Gulf Eagle Contracting",
  arabicName: "نسر الخليج للمقاولات",
  foundingYear: 1994,
  tagline: "Your Professional Construction Partner",
  phone: "+971 2 449 1300",
  phoneHref: "tel:+97124491300",
  fax: "+971 2 444 8858",
  email: "gecgulf@eim.ae",
  poBox: "P.O. Box 31814",
  city: "Abu Dhabi",
  country: "United Arab Emirates",
  countryCode: "AE",
  // From the certificates printed in the brochure (2014). TODO: confirm with GEC, and add the map location.
  streetAddress: "Mezzanine Floor, Ali Gaith Al Suwaidi Building, Muroor Road" as string | null,
  mapEmbedUrl: null as string | null,
  factory: {
    name: "ICAD Factory",
    location: "ICAD, Musaffah, Abu Dhabi",
    phone: "+971 2 550 0860",
    phoneHref: "tel:+97125500860",
    fax: "+971 2 550 0861",
    email: "plant@gecgulf.ae",
  },
  // TODO: real social accounts. Empty = icons hidden.
  social: [] as { label: string; href: string }[],
};

export const yearsOfExperience = () => new Date().getFullYear() - company.foundingYear;

export type NavItem = { label: string; href: string; children?: NavItem[] };

export const mainNav: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "About",
    href: "/about",
    children: [
      { label: "Profile", href: "/about" },
      { label: "HSE & Quality", href: "/about/hse-quality" },
      { label: "Chairman's Message", href: "/about/chairmans-message" },
    ],
  },
  {
    label: "Core Construction",
    href: "/services",
    children: [
      { label: "Civil Construction", href: "/services/civil-construction" },
      { label: "Metal Structure", href: "/services/metal-structure" },
      { label: "Caravans Manufacturing", href: "/services/caravans-manufacturing" },
      { label: "MEP Services", href: "/services/mep-services" },
    ],
  },
  {
    label: "Projects",
    href: "/projects",
    children: [
      { label: "Completed", href: "/projects?status=completed" },
      { label: "Ongoing", href: "/projects?status=ongoing" },
    ],
  },
  { label: "Careers", href: "/careers" },
  { label: "Contact", href: "/contact" },
];

export const footerNav: NavItem[] = [
  { label: "About", href: "/about" },
  { label: "Core Construction", href: "/services" },
  { label: "Projects", href: "/projects" },
  { label: "Careers", href: "/careers" },
  { label: "Contact", href: "/contact" },
  { label: "Privacy Policy", href: "/privacy-policy" },
];

export const specialties = [
  "Tower Building Construction",
  "Residential & Commercial Projects",
  "All Types of Military Camps",
  "All Types of Military Structures",
  "Military Engineering",
  "K-Span System",
  "Super-Span System",
  "Design & Planning",
  "Protective Structures",
  "Roads & Infrastructure",
  "MEP Services",
  "Villa Compounds & Hotels",
];

export const brochure = {
  href: "/brochure/gec-brochure.pdf",
  label: "Download GEC Brochure",
  size: "3.8 MB",
};
