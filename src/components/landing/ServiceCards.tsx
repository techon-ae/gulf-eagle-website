import { getServices } from "@/lib/data/settings";
import { ServicePanels } from "./ServicePanels";
import { CtaStrip } from "./shared";

export async function ServiceCards() {
  const services = await getServices();
  return (
    <section aria-labelledby="experience-intro" className="container-site py-16 lg:py-24">
      <div data-aos="fade-up" className="text-center">
        <p className="text-sm font-bold tracking-widest text-brand-dark uppercase">Great experience in building</p>
        <h2 id="experience-intro" className="mt-3 text-3xl font-bold sm:text-4xl">
          Our core services
        </h2>
        <span aria-hidden="true" className="mx-auto mt-4 block h-1 w-16 bg-brand" />
      </div>
      <div data-aos="fade-up" className="mt-12">
        <ServicePanels services={services.map(({ slug, title, short, image, lists }) => ({ slug, title, short, image, points: lists?.[0]?.items ?? [] }))} />
      </div>
      <CtaStrip text="Offering high quality construction solutions" href="/contact" label="Build your dream now" />
    </section>
  );
}
