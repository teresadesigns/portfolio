import { notFound } from "next/navigation";

// No articles are published yet. The previous template article
// ("Designing for Cognitive Load") is in git history if needed.
// When writing goes live, replace this with real per-slug content
// and a generateMetadata() export.
export default function ArticlePage() {
  notFound();
}
