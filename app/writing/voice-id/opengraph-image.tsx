import { card, ogSize } from "@/lib/og";
import { essay } from "./essay";

export const alt = `${essay.title} An essay by Teresa Yeh.`;
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return card({ title: essay.title, what: "Essay", tone: "yellow" });
}
