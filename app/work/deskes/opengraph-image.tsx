import { caseStudyCard, ogSize } from "@/lib/og";

export const alt = "When a good usability score hides a problem A UX research case study by Teresa Yeh.";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return caseStudyCard("When a good usability score hides a problem", "Testing a mental wellness platform for young people in Kenya.");
}
