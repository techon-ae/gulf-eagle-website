import { company } from "@/content/site";
import { ContactForm } from "@/components/forms/ContactForm";
import { SectionTitle } from "@/components/ui/Section";
import { Mail, Phone } from "@/components/ui/icons";

export function ContactSection({
  title,
  intro,
  headingLevel = "h2",
}: {
  title: string;
  intro: string;
  headingLevel?: "h1" | "h2";
}) {
  return (
    <section aria-labelledby="contact-heading" className="container-site grid gap-10 py-16 lg:grid-cols-2 lg:gap-14 lg:py-24">
      <div data-aos="fade-up">
        <SectionTitle id="contact-heading" as={headingLevel} lines={title} className="max-w-lg" />
        <p className="mt-4 max-w-md text-[1.0625rem] leading-relaxed text-muted">{intro}</p>
        <ul className="mt-10 grid gap-4">
          <li>
            <a href={company.phoneHref} className="inline-flex items-center gap-3 text-lg hover:text-brand">
              <Phone className="size-5 text-brand" /> {company.phone}
            </a>
          </li>
          <li>
            <a href={`mailto:${company.email}`} className="inline-flex items-center gap-3 text-lg hover:text-brand">
              <Mail className="size-5 text-brand" /> {company.email}
            </a>
          </li>
        </ul>
      </div>
      <div data-aos="fade-up" data-aos-delay="150">
        <ContactForm />
      </div>
    </section>
  );
}
