import { existsSync } from "node:fs";
import { join } from "node:path";
import { getServices, getStats } from "@/lib/data/settings";
import { CraneScene } from "./CraneScene";
import { yearsInBusiness } from "./ExperienceBand";

/** A picture from public/images/story, if it has been added. Otherwise the scene draws its own. */
function art(name: string) {
  const ext = ["webp", "png"].find((e) => existsSync(join(process.cwd(), "public/images/story", `${name}.${e}`)));
  return ext ? `/images/story/${name}.${ext}` : undefined;
}

/** Scroll story below the hero: a crane sets the GEC block on a truck, then the company slides past. */
export async function CraneStory() {
  const [services, stats, years] = await Promise.all([getServices(), getStats(), yearsInBusiness()]);
  return (
    <CraneScene
      art={{ crane: art("crane") }}
      services={services.map((s) => ({ slug: s.slug, title: s.title, short: s.short }))}
      facts={[{ value: `${years}+`, label: "Years in the UAE" }, ...stats.filter((s) => s.value !== "1994")]}
    />
  );
}
