import { home } from "@/content/pages";
import { PillLink, SquareArrow, TextLink } from "@/components/ui/Button";
import { SiteImage } from "@/components/ui/SiteImage";
import { getStats } from "@/lib/data/settings";

/** Hero facts come from Admin > Settings (defaults: 1994 / 80+ / 4 divisions). */
export async function Hero() {
  const facts = await getStats();
  return (
    <section className="container-site grid items-center gap-12 pt-10 pb-16 lg:grid-cols-[1fr_minmax(0,560px)] lg:gap-16 lg:pt-20 lg:pb-24">
      <div>
        <h1 className="text-[2.5rem] leading-[1.15] font-bold sm:text-6xl lg:text-[4.25rem] lg:leading-[1.27]">
          <span className="block">{home.heroTitle[0]}</span>
          <span className="block">{home.heroTitle[1]}</span>
        </h1>
        <p className="mt-6 max-w-[36rem] text-lg leading-[1.5] text-muted">{home.heroIntro}</p>
        <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
          <PillLink href="/contact" className="min-h-[60px] px-10">
            Start project
          </PillLink>
          <TextLink href="/contact" className="text-[1.0625rem]">
            Get a free consultation
          </TextLink>
        </div>
        <dl className="mt-14 grid max-w-xl grid-cols-3 gap-6">
          {facts.map((f) => (
            <div key={f.label + f.value} className="flex flex-col-reverse">
              <dt className="mt-2 text-sm sm:text-base">{f.label}</dt>
              <dd className="font-sans text-4xl font-semibold tracking-tight sm:text-5xl lg:text-[4rem] lg:leading-none">
                {f.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      {/* Image card with the Figma red badge (top-left notch) and arrow (bottom-right notch). */}
      <div className="relative aspect-[560/597] w-full overflow-hidden rounded-card">
        <SiteImage
          name="projects-residential-tower-al-nahyan-abu-dhabi-01"
          fill
          preload
          sizes="(min-width: 1024px) 560px, 100vw"
          className="object-cover"
        />
        <div className="notch-tl">
          <p className="flex size-[104px] flex-col justify-center rounded-tile bg-brand-dark p-3 font-display leading-none font-bold text-white sm:size-[134px]">
            <span className="text-[0.7rem] leading-tight sm:text-[0.95rem]">GULF EAGLE CONTRACTING</span>
            <span className="mt-1 text-[1.9rem] sm:text-[2.4rem]">CO.</span>
          </p>
        </div>
        <div className="notch">
          <SquareArrow href="/projects" label="View our projects" size="lg" />
        </div>
      </div>
    </section>
  );
}
