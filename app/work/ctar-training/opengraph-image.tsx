import { caseStudyCard, ogSize } from "@/lib/og";

export const alt = "Why older adults don’t keep training A UX research case study by Teresa Yeh.";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return caseStudyCard("Why older adults don’t keep training", "A biofeedback game, 30 adults aged 50+, and what enjoyment couldn’t explain.");
}
