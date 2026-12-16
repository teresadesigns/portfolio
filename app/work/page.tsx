import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/container";

export const metadata: Metadata = {
  title: "Work",
  description: "Case studies in UX research for healthcare, behavior change and long-term adoption.",
};

// Titles, descriptions and tags match the homepage Selected Work cards.
const projects = [
  {
    href: "/work/ctar-training",
    title: "The Adoption Gap: Why Older Adults Don't Keep Training?",
    meta: "Lead UX Researcher & Interaction Designer · Sep 2022 – Jun 2024",
    description:
      "Investigating how flow-informed interaction design influences engagement and continuous intention to use in preventive swallowing training.",
    tags: "Research design · Moderated user testing · SEM analysis · Contextual observation · Interdisciplinary collaboration",
    image: "/work/ctar/cover.jpg",
    alt: "An older woman eating a spoonful of food with a focused expression",
  },
  {
    href: "/work/deskes",
    title: "Də'skəs Usability Study",
    meta: "UX Researcher · Jan 2026 – Mar 2026",
    description:
      "End-to-end usability evaluation of a mental wellness social platform for young people in Kenya.",
    tags: "Usability testing · Think-aloud · SUS · Cross-cultural research · Severity rating",
    image: "/work/deskes/cover.jpg",
    alt: "Də'skəs home page with activity feed and AI assistant, tested in the study",
  },
  {
    href: "/work/spendsense",
    title: "SpendSense: a budget you can recover from",
    meta: "UX Researcher · 10 weeks, UW HCDE",
    description:
      "A budgeting app that helps early-career professionals rebalance after overspending, without guilt.",
    tags: "Survey & interviews · Synthesis · Usability testing · Rebalance flow design",
    image: "/work/spendsense/hero.jpg",
    alt: "SpendSense app screens: goal setting, visual tracking, budget rebalance, and personalized support",
  },
];

const text = { fontFamily: "var(--font-inter)", fontSize: "16px", color: "#525252", letterSpacing: "-0.2px", lineHeight: 1.5 };

export default function WorkPage() {
  return (
    <>
      <section>
        <Container size="wide">
          <h1>Work</h1>
          <p style={{ marginTop: "var(--spacing-inline)", color: "var(--foreground-muted)" }}>
            Case studies in UX research for healthcare, behavior change, and long-term adoption.
          </p>
        </Container>
      </section>

      <section>
        <Container size="wide">
          {projects.map((p) => (
            <article key={p.href} style={{ marginBottom: "90px" }}>
              <Link href={p.href} className="work-card" style={{ display: "block", borderBottom: "none", color: "inherit" }}>
                <div
                  style={{
                    width: "100%",
                    height: "clamp(220px, 48.75vw, 546px)",
                    background: "#E8E8E8",
                    borderRadius: "4px",
                    overflow: "hidden",
                  }}
                >
                  {p.image && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={p.image}
                      alt={p.alt}
                      loading="lazy"
                      style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: p.href === "/work/ctar-training" ? "center 30%" : "top", display: "block" }}
                    />
                  )}
                </div>
                <div style={{ marginTop: "15px", maxWidth: "650px" }}>
                  <p style={{ ...text, fontWeight: 600 }}>{p.title}</p>
                  <p style={{ ...text, fontSize: "14px", color: "#6E6E6E" }}>{p.meta}</p>
                  <p style={{ ...text, marginTop: "6px" }}>{p.description}</p>
                  <div className="work-card-tags">
                    <p style={{ ...text, marginTop: "10px", color: "#6E6E6E" }}>{p.tags}</p>
                  </div>
                </div>
              </Link>
            </article>
          ))}
        </Container>
      </section>
    </>
  );
}
