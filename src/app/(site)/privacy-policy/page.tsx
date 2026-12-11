import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { PageHeader } from "@/components/ui/Section";
import { company } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Privacy Policy",
  description: "How Gulf Eagle Contracting collects, uses and protects personal data submitted through this website.",
  path: "/privacy-policy",
});

/*
 * Plain-language baseline policy covering what this site actually collects.
 * TODO: have GEC's legal adviser review before launch (UAE PDPL).
 */
const sections = [
  {
    h: "Who we are",
    p: [
      `${company.name} ("GEC", "we") operates this website. You can contact us at ${company.email} or ${company.phone}, ${company.poBox}, ${company.city}, ${company.country}.`,
    ],
  },
  {
    h: "What we collect",
    p: [
      "Contact form: your name, email address, optional phone number and your message.",
      "Job applications: your name, contact details, the position you apply for, your CV file and any cover note.",
      "Technical data: standard server logs (IP address, browser type, pages requested) kept for security and troubleshooting.",
    ],
  },
  {
    h: "How we use it",
    p: [
      "We use contact details only to respond to your enquiry, and application data only to assess your application for employment with GEC.",
      "We do not sell personal data and we do not use it for advertising.",
    ],
  },
  {
    h: "How long we keep it",
    p: [
      "Enquiries are kept for up to 24 months. Applications are kept for up to 12 months, unless you ask us to delete them sooner.",
    ],
  },
  {
    h: "Who can see it",
    p: [
      "Only authorised GEC staff. Our hosting, database, email and file-storage providers process data on our behalf under contract.",
    ],
  },
  {
    h: "Your rights",
    p: [
      `You can ask to see, correct or delete the personal data we hold about you by emailing ${company.email}.`,
    ],
  },
  {
    h: "Cookies",
    p: [
      "This website does not use advertising or tracking cookies. Our administration area uses a strictly necessary session cookie for signed-in staff only.",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Privacy Policy", path: "/privacy-policy" }]} />
      <PageHeader title="Privacy Policy" intro="Last updated: December 2026" />
      <div className="container-site grid max-w-3xl gap-10 pb-24">
        {sections.map((s) => (
          <section key={s.h}>
            <h2 className="text-2xl font-bold">{s.h}</h2>
            {s.p.map((t) => (
              <p key={t.slice(0, 24)} className="mt-3 text-lg leading-relaxed text-muted">
                {t}
              </p>
            ))}
          </section>
        ))}
      </div>
    </>
  );
}
