import type { Metadata } from "next";
import { Container } from "@/components/container";
import { PageHeader } from "@/components/section";

export const metadata: Metadata = {
  title: "Thinking",
  // Hidden from the site until there is writing; keep it out of search too.
  robots: { index: false, follow: true },
  description:
    "Writing by Teresa Yeh on UX research, design, and human-centered systems: coming soon.",
};

export default function ThinkingPage() {
  return (
    <Container size="wide" padded>
      <PageHeader
        title="Thinking"
        lede="Writing about UX research, design, and human-centered systems."
      />
      <p className="page-note">Coming soon.</p>
    </Container>
  );
}
