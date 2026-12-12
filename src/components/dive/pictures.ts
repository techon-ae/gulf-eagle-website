import type { ImageKey } from "@/lib/images.generated";

/*
 * The dive, in order; the last picture leads back to the first. These are
 * placeholder photos until the video frames exist.
 */
export const chapters = [
  { label: "01 · Civil Construction", lines: ["Built from", "the ground"] },
  { label: "02 · Metal Structure", lines: ["Steel takes", "its shape"] },
  { label: "03 · Caravans", lines: ["Made in", "our factory"] },
  { label: "04 · MEP & Handover", lines: ["Every system", "switched on"] },
];

export const pictures: { image: ImageKey; title: string; line: string; chapter: number }[] = [
  { image: "stock-tower-cranes", title: "The Skyline", line: "Cranes at dusk", chapter: 0 },
  { image: "stock-site-briefing", title: "Site Briefing", line: "Every day starts here", chapter: 0 },
  { image: "stock-rebar-grid", title: "Foundations", line: "Reinforcement grid", chapter: 0 },
  { image: "stock-site-workers-rebar", title: "The Frame", line: "Fixing the steel", chapter: 0 },
  { image: "site-tile-covered-parking", title: "Steel Frame", line: "Designed in-house", chapter: 1 },
  { image: "site-service-metal-workshop", title: "Welding", line: "Steel joined in-house", chapter: 1 },
  { image: "site-service-caravan", title: "Site Cabins", line: "Fire-rated modular units", chapter: 2 },
  { image: "site-service-mep-parking", title: "Services In", line: "Electrical and fire protection", chapter: 3 },
  { image: "site-tile-villas", title: "Handover", line: "Ready to move in", chapter: 3 },
];
