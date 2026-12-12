import type { Metadata } from "next";
import { DiveExperience } from "@/components/dive/DiveExperience";

/** Preview of the endless-zoom page. Not indexed until the real pictures exist. */
export const metadata: Metadata = {
  title: "The Dive",
  robots: { index: false, follow: false },
};

export default function DivePage() {
  return <DiveExperience />;
}
