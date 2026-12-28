import { pageMetadata } from "@/lib/seo";
import { pieces } from "@/lib/playground";
import { Gallery } from "@/components/gallery";
import { PageHeader } from "@/components/page-header";

export const metadata = pageMetadata({
  path: "/playground",
  markdown: true,
  title: "Playground",
  description:
    "Design work by Teresa Yeh outside of research, with products for older adults, illustrations, a T-shirt, packaging, color planning and app design.",
});

export default function PlaygroundPage() {
  return (
    <div className="wrap">
      <PageHeader title="Playground" lede="Product concepts, illustrations and visual design. Open a piece to see how I made it." />
      <Gallery pieces={pieces} />
    </div>
  );
}
