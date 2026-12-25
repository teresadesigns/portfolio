import { caseStudyCard, ogSize } from "@/lib/og";

export const alt = "A budget you can recover from A UX research case study by Teresa Yeh.";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return caseStudyCard("A budget you can recover from", "Designing for the moment people overspend and usually quit.");
}
