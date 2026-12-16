import type { Metadata } from "next";
import { Container } from "@/components/container";
import { PageHeader, Section } from "@/components/section";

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
        meta={["Teresa Yeh", "Thinking out loud", "Notes and essays", "2026"]}
        title="Thinking"
        lede="Writing about UX research, design, and human-centered systems."
      />
      <Section label="Writing" num="01">
        <h2 className="sec-title">Coming soon</h2>
        <p className="sec-text" style={{ marginTop: "10px" }}>
          My thoughts on trends, technology, design, and more.
        </p>
      </Section>
    </Container>
  );
}
