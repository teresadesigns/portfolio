import { notFound } from "next/navigation";

// Case studies live at their own routes (e.g. /work/ctar-training, /work/deskes).
// This catch-all previously rendered a template "Healthcare Portal Redesign"
// case study with sample metrics for ANY /work/<slug> URL. It now 404s instead.
// The template is in git history if needed.
export default function CaseStudyPage() {
  notFound();
}
