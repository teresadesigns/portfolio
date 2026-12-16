import Link from "next/link";
import { Container } from "@/components/container";
import { MetaRow, Section } from "@/components/section";
import { ProjectSection } from "@/components/project-section";
import { projects } from "@/lib/projects";

const playgroundPreview = [
  { src: "/playground/pebble.jpg", alt: "Pebble, a small squeezable object for patients at clinic visits" },
  { src: "/playground/ruilong-illustrations.jpg", alt: "Illustrations for a Ruilong tourist map" },
  { src: "/playground/chinatown-hacks-poster.jpg", alt: "Chinatown Hacks 2025 poster" },
];

export default function Home() {
  return (
    <div className="home-page">
      <Container size="wide" padded>
        {/* Intro */}
        <section id="hero" style={{ padding: 0 }}>
          <MetaRow items={["Teresa Yeh", "UX Researcher", "MS HCDE, University of Washington", "2026"]} />
          <p className="wordmark" style={{ fontSize: "clamp(56px, 9vw, 104px)", lineHeight: 1, marginTop: "56px" }}>
            [teresa yeh]
          </p>
          <h1
            style={{
              fontSize: "clamp(26px, 3.4vw, 40px)",
              fontWeight: 400,
              lineHeight: 1.25,
              letterSpacing: "-0.02em",
              color: "var(--foreground)",
              marginTop: "24px",
              maxWidth: "820px",
            }}
          >
            studies what stands between{" "}<br className="br-desktop" />
            people and the support they need.
          </h1>
          <p style={{ fontSize: "15px", lineHeight: 1.6, color: "var(--foreground-muted)", marginTop: "28px", maxWidth: "600px" }}>
            UX Researcher. Currently an MS HCDE student at UW. I focus on healthcare, behavior change, and long-term
            adoption, with a background in industrial design and a master&apos;s thesis on swallowing training.
          </p>
          <p style={{ marginTop: "28px" }}>
            <Link href="/work" className="sec-link" style={{ borderBottom: "none" }}>
              See my work →
            </Link>
          </p>
        </section>

        {/* Selected work */}
        {projects.map((p, i) => (
          <ProjectSection key={p.href} project={p} num={String(i + 1).padStart(2, "0")} />
        ))}

        {/* Thinking out loud */}
        <Section label="Thinking out loud" num="04" id="thinking-out-loud">
          <h2 className="sec-title">Coming soon</h2>
          <p className="sec-text" style={{ marginTop: "10px" }}>
            My thoughts on trends, technology, design, and more.
          </p>
        </Section>

        {/* Playground */}
        <Section label="Playground" num="05" id="playground-teaser">
          <Link href="/playground" className="work-card" style={{ display: "block", borderBottom: "none", color: "inherit" }}>
            <h2 className="sec-title">Visual and interaction side projects</h2>
            <p className="sec-text" style={{ marginTop: "10px" }}>
              Illustration, packaging, posters and prototypes from school, internships and hackathons.
            </p>
            <div className="playground-strip">
              {playgroundPreview.map((img) => (
                <div key={img.src} className="sec-img" style={{ aspectRatio: "4 / 3", marginTop: 0 }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={img.src} alt={img.alt} loading="lazy" />
                </div>
              ))}
            </div>
            <p className="sec-link">See the playground →</p>
          </Link>
        </Section>

        {/* Contact */}
        <Section label="Contact" id="closing">
          <p style={{ fontSize: "clamp(18px, 2vw, 22px)", lineHeight: 1.45, fontWeight: 300, color: "var(--foreground)" }}>
            Still curious about [ teresa ]?{" "}
            <a href="mailto:chyeh12@uw.edu" style={{ color: "var(--accent)", borderBottom: "1px solid var(--accent)" }}>
              Let&apos;s connect!
            </a>
          </p>
        </Section>
      </Container>
    </div>
  );
}
