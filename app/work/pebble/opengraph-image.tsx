import { caseStudyCard, ogSize } from "@/lib/og";

export const alt = "Pebble, a quiet way to ask for support. An interaction design case study by Teresa Yeh.";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return caseStudyCard("Pebble, a quiet way to ask for support", "A small object patients can squeeze at the clinic.");
}
