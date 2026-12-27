import { caseStudyCard, ogSize } from "@/lib/og";

export const alt = "A mental wellness platform for young people in Kenya. A UX research case study by Teresa Yeh.";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return caseStudyCard("/work/deskes");
}
