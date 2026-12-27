import { pageMetadata } from "@/lib/seo";
import { Container } from "@/components/container";
import { ProjectSection } from "@/components/project-section";
import { projects } from "@/lib/projects";

export const metadata = pageMetadata({
  path: "/work",
  title: "Work",
  description: "UX research case studies by Teresa Yeh: healthcare, behavior change and long-term adoption.",
});

export default function WorkPage() {
  return (
    <Container size="wide" padded>
      <section style={{ padding: 0 }}>
        <h1 className="page-title">Work</h1>
        <p style={{ fontSize: "15px", color: "var(--foreground-muted)", maxWidth: "600px" }}>
          Case studies in UX research and interaction design for healthcare, behavior change, and long-term adoption.
        </p>
      </section>
      {projects.map((p, i) => (
        <ProjectSection key={p.href} project={p} num={String(i + 1).padStart(2, "0")} />
      ))}
    </Container>
  );
}
