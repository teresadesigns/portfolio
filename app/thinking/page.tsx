import type { Metadata } from "next";
import { Container } from "@/components/container";

export const metadata: Metadata = {
  title: "Thinking",
  description:
    "Writing by Teresa Yeh on UX research, design, and human-centered systems: coming soon.",
};

export default function ThinkingPage() {
  return (
    <>
      <section>
        <Container>
          <h1>Thinking</h1>
          <p style={{ marginTop: "var(--spacing-inline)", color: "var(--foreground-muted)" }}>
            Writing about UX research, design, and human-centered systems.
          </p>
        </Container>
      </section>

      <section>
        <Container>
          <div
            style={{
              marginTop: "var(--spacing-block)",
              paddingTop: "var(--spacing-block)",
              paddingBottom: "var(--spacing-block)",
              borderTop: "1px solid var(--border)",
              borderBottom: "1px solid var(--border)",
            }}
          >
            <p style={{ color: "var(--foreground-muted)", fontWeight: 600 }}>coming soon.</p>
            <p style={{ marginTop: "0.25rem", color: "var(--foreground-muted)" }}>
              my thoughts on trends, technology, design, and more.
            </p>
          </div>
        </Container>
      </section>
    </>
  );
}
