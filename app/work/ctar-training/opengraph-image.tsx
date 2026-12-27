import { caseStudyCard, ogSize } from "@/lib/og";

export const alt = "The Adoption Gap: Why Older Adults Don’t Keep Training. A UX research case study by Teresa Yeh.";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return caseStudyCard("/work/ctar-training");
}
