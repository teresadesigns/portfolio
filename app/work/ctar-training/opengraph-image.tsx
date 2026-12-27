import { cardAlt, caseStudyCard, ogSize } from "@/lib/og";

const href = "/work/ctar-training";

export const alt = cardAlt(href);
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return caseStudyCard(href);
}
