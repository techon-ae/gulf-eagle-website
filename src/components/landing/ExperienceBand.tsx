import { SiteImage } from "@/components/ui/SiteImage";
import { home } from "@/content/pages";
import { getStats } from "@/lib/data/settings";
import { RedButton } from "./shared";

export async function ExperienceBand() {
  const facts = await getStats();
  return (
    <section aria-labelledby="years-heading" className="grid bg-night text-white lg:grid-cols-[42%_1fr]">
      <div className="relative min-h-80 overflow-hidden bg-brand lg:min-h-[550px] lg:[clip-path:polygon(0_0,100%_0,88%_100%,0_100%)]">
        <SiteImage name="stock-crane-lift" fill sizes="(min-width: 1024px) 42vw, 100vw" className="object-cover object-[center_70%] mix-blend-multiply" />
        <p className="absolute right-12 bottom-8 flex items-center gap-3 rounded-l-full bg-white py-4 pr-8 pl-10 text-night">
          <span className="text-6xl font-bold text-brand">30+</span>
          <span className="text-sm leading-tight uppercase">
            Years of
            <strong className="block text-3xl">Experience</strong>
          </span>
        </p>
      </div>
      <div className="flex flex-col justify-center px-6 py-16 sm:px-12 lg:px-20">
        <h2 id="years-heading" className="text-3xl font-bold">
          Building the UAE since 1994
        </h2>
        <p className="mt-4 max-w-md leading-relaxed text-white/80">{home.whyIntro}</p>
        <dl className="mt-8 flex flex-wrap gap-x-12 gap-y-6">
          {facts.map((f) => (
            <div key={f.label + f.value} className="flex flex-col-reverse">
              <dt className="mt-1 text-sm">{f.label}</dt>
              <dd className="text-5xl font-bold text-brand">{f.value}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-8">
          <RedButton href="/projects">Explore more</RedButton>
        </div>
      </div>
    </section>
  );
}
