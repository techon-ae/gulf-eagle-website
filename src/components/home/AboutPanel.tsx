import { home } from "@/content/pages";
import { SquareArrow } from "@/components/ui/Button";

/** Figma "About us" panel: grey card, red label in a top-left notch, arrow in a bottom-right notch. */
export function AboutPanel() {
  const [lead, ...rest] = home.about.split("GULF EAGLE CONTRACTING");
  return (
    <section aria-labelledby="about-heading" className="container-site py-10 lg:py-16">
      <div className="relative rounded-card bg-surface px-6 pt-16 pb-28 sm:px-8 lg:pt-[4.5rem] lg:pb-20 lg:pr-32">
        <div className="notch-tl">
          <h2 id="about-heading" className="pt-1 pr-2 font-sans text-[0.9375rem] font-normal tracking-normal text-brand-dark">
            About us
          </h2>
        </div>
        <p className="text-2xl leading-[1.55] sm:text-3xl lg:indent-[6.25rem] lg:text-4xl lg:leading-[1.58]">
          {lead}
          <strong className="font-semibold">GULF EAGLE CONTRACTING</strong>
          {rest.join("GULF EAGLE CONTRACTING")}
        </p>
        <div className="notch">
          <SquareArrow href="/about" label="Read our company profile" />
        </div>
      </div>
    </section>
  );
}
