import { caseStudyCard, ogSize } from "@/lib/og";

export const alt = "SpendSense, a budget you can recover from. A UX research case study by Teresa Yeh.";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return caseStudyCard("/work/spendsense");
}
