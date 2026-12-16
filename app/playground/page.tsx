import type { Metadata } from "next";
import { Container } from "@/components/container";

export const metadata: Metadata = {
  title: "Playground",
  description: "Creative experiments and explorations by Teresa Yeh: coming soon.",
};

export default function PlaygroundPage() {
  return (
    <>
      <section>
        <Container>
          <h1>Playground</h1>
          <p style={{ marginTop: "var(--spacing-inline)", color: "var(--foreground-muted)" }}>
            Creative experiments and explorations outside of research work.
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
              a home for side projects, sketches, and experiments.
            </p>
          </div>
        </Container>
      </section>
    </>
  );
}
