import { PillLink } from "@/components/ui/Button";

/** Closing call to action used on inner pages (black rounded block, as the Figma footer/projects section). */
export function CtaBand({ title = "Let's build something great together!", text }: { title?: string; text?: string }) {
  return (
    <section data-aos="fade-up" className="container-site py-16 lg:py-24">
      <div className="relative flex flex-col items-start gap-6 rounded-card bg-brand p-8 sm:p-12 lg:flex-row lg:items-center lg:justify-between lg:p-16">
        <div>
          <h2 className="max-w-2xl text-3xl leading-tight font-bold text-white lg:text-[2.75rem]">{title}</h2>
          {text && <p className="mt-3 max-w-xl text-xl font-semibold text-white">{text}</p>}
        </div>
        <PillLink href="/contact" className="min-h-[56px] shrink-0">
          Contact us
        </PillLink>
      </div>
    </section>
  );
}
