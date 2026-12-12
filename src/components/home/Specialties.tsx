import { brochure, specialties } from "@/content/site";
import { SectionTitle } from "@/components/ui/Section";
import { Download } from "@/components/ui/icons";
import { getBrochure } from "@/lib/data/settings";

/** Old-site "Specialist in the fields of" list + brochure download, in Figma panel style. */
export async function Specialties() {
  const file = await getBrochure();
  return (
    <section data-aos="fade-up" aria-labelledby="specialties-heading" className="container-site py-10 lg:py-16">
      <div className="relative grid gap-10 rounded-card bg-surface p-6 sm:p-10 lg:grid-cols-[minmax(0,420px)_1fr] lg:p-14">
        <div>
          <SectionTitle id="specialties-heading" lines={["Specialists in", "the fields of"]} />
          <p className="mt-4 text-[1.0625rem] leading-relaxed text-muted">
            Speed, quality, multi-purpose and modern design, and efficiency are the main advantages of our
            buildings and steel arched structures.
          </p>
          <a
            href={file.href}
            download
            className="mt-8 inline-flex min-h-12 items-center gap-3 rounded-full bg-ink px-7 text-base font-medium text-white transition-colors hover:bg-brand"
          >
            <Download className="size-4" />
            {brochure.label}
            <span className="text-white/60">PDF, {file.size}</span>
          </a>
        </div>
        <ul className="grid content-start gap-3 sm:grid-cols-2">
          {specialties.map((s) => (
            <li key={s} className="flex items-center gap-3 rounded-2xl bg-white px-5 py-4 text-[1.0625rem]">
              <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-brand" />
              {s}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
