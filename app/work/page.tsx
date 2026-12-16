import type { Metadata } from "next";
import { Container } from "@/components/container";
import { MetaRow } from "@/components/section";
import { ProjectSection } from "@/components/project-section";
import { projects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Work",
  description: "UX research case studies by Teresa Yeh: healthcare, behavior change and long-term adoption.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  return (
    <Container size="wide" padded>
      <section style={{ padding: 0 }}>
        <MetaRow items={["Teresa Yeh", "Selected work", "UX research case studies", "2022 – 2026"]} />
        <h1 className="page-title">Work</h1>
        <p style={{ fontSize: "15px", color: "var(--foreground-muted)", maxWidth: "600px" }}>
          Case studies in UX research for healthcare, behavior change, and long-term adoption.
        </p>
      </section>
      {projects.map((p, i) => (
        <ProjectSection key={p.href} project={p} num={String(i + 1).padStart(2, "0")} />
      ))}
    </Container>
  );
}
