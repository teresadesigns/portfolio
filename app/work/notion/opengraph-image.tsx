import { caseStudyCard, ogSize } from "@/lib/og";

export const alt = "Why people stop exploring Notion. A UX research case study by Teresa Yeh.";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return caseStudyCard("/work/notion");
}
