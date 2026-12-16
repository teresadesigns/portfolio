import type { Metadata } from "next";
import { Container } from "@/components/container";

export const metadata: Metadata = {
  title: "About",
  description:
    "Teresa Yeh is a UX researcher and MS HCDE student at the University of Washington, focused on healthcare, behavior change, and long-term adoption.",
};

export default function AboutPage() {
  return (
    <article>
      <header>
        <section>
          <Container>
            <h1>About</h1>
          </Container>
        </section>
      </header>

      {/* Intro */}
      <section>
        <Container>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/about/teresa.jpg"
            alt="Portrait of Teresa Yeh"
            style={{
              width: "min(280px, 70%)",
              aspectRatio: "1 / 1",
              objectFit: "cover",
              borderRadius: "8px",
              display: "block",
              marginBottom: "var(--spacing-block)",
            }}
          />
          <p style={{ fontSize: "1.125rem", lineHeight: 1.7 }}>
            Hi, I&apos;m Teresa. I&apos;m a UX researcher and product designer focused on
            healthcare and behavior change — on what makes solutions actually reach
            the people they&apos;re built for, and sustain a place in their lives.
          </p>
          <p style={{ marginTop: "var(--spacing-element)", lineHeight: 1.7 }}>
            I study what stands between a person and the support they need. Sometimes
            it&apos;s awareness and access. Sometimes, I&apos;ve learned, it&apos;s the design itself.
          </p>
        </Container>
      </section>

      {/* Journey */}
      <section>
        <Container>
          <h2>Journey</h2>
          <p style={{ marginTop: "var(--spacing-element)", lineHeight: 1.7 }}>
            I trained in industrial design in Taiwan (B.Des &amp; M.Des, Tatung University),
            where one question kept unsettling me: why are so many well-designed solutions
            never actually used? Working across assistive technology, healthcare, and a
            humanitarian toolkit for communities in Kenya, I kept seeing the same pattern —
            the most sophisticated designs failed to get adopted, while simpler ones that
            accounted for real constraints (budget, supply chains, existing workflows)
            were the ones that actually reached people.
          </p>
          <p style={{ marginTop: "var(--spacing-element)", lineHeight: 1.7 }}>
            That question became personal watching my grandmother — a farmer&apos;s wife who
            learned to read as an adult and took painting classes in her later years —
            slowly withdraw after my grandfather passed, until Parkinson&apos;s and dementia
            took hold. By the time she could no longer remember my name, the window for
            early intervention had long passed. The gap wasn&apos;t in whether treatment
            existed. It was in everything surrounding the moment a person or family
            needed to act.
          </p>
          <p style={{ marginTop: "var(--spacing-element)", lineHeight: 1.7 }}>
            My master&apos;s thesis put that question to the test: I designed a biofeedback
            swallowing-rehabilitation device for older adults, grounded in Flow Theory and
            speech-therapist interviews. It worked — but user testing revealed the
            motivational logic was mine, not theirs. Older adults brought their own rhythms,
            their own reasons, their own definitions of what mattered. That became a core
            principle, and the realization that better design decisions required stronger
            research foundations than industrial design alone could give me — which is what
            brought me to the M.S. in Human Centered Design &amp; Engineering at the
            University of Washington.
          </p>
        </Container>
      </section>

      {/* Values & mindset */}
      <section>
        <Container>
          <h2>Values &amp; mindset</h2>
          <p style={{ marginTop: "var(--spacing-element)", lineHeight: 1.7 }}>
            I&apos;m drawn to problems with long-term consequences: health behavior, daily
            habits, well-being — places where getting it right means earning a quiet,
            lasting place in someone&apos;s life.
          </p>
          <ul style={{ marginTop: "var(--spacing-element)", lineHeight: 1.9, paddingLeft: "1.25rem", listStyle: "disc" }}>
            <li>Understanding root causes over jumping to solutions</li>
            <li>Designing for long-term use and adherence over delight and novelty</li>
            <li>Bridging research and making — evidence that shapes decisions</li>
            <li>Empathy with rigor: caring about impact, not just output</li>
          </ul>
        </Container>
      </section>

      {/* Skills & Expertise */}
      <section>
        <Container>
          <h2>Skills &amp; expertise</h2>
          <div style={{ marginTop: "var(--spacing-block)", display: "flex", flexDirection: "column", gap: "var(--spacing-block)" }}>
            <div>
              <h3>Research methods</h3>
              <p style={{ marginTop: "var(--spacing-inline)", color: "var(--foreground-muted)", lineHeight: 1.7 }}>
                Mixed-methods research design · Usability testing &amp; moderation · User interviews ·
                Survey design · Thematic analysis · Accessibility audits · Statistical analysis
                (Spearman&apos;s, Mann-Whitney U, SEM)
              </p>
            </div>
            <div>
              <h3>Tools</h3>
              <p style={{ marginTop: "var(--spacing-inline)", color: "var(--foreground-muted)", lineHeight: 1.7 }}>
                Atlas.ti · NVivo · SmartPLS · Python &amp; Excel (analysis &amp; visualization) ·
                Tableau · Figma
              </p>
            </div>
            <div>
              <h3>Domains</h3>
              <p style={{ marginTop: "var(--spacing-inline)", color: "var(--foreground-muted)", lineHeight: 1.7 }}>
                Healthcare · Behavior change · Accessibility · Aging &amp; rehabilitation ·
                Assistive technology
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* Resume */}
      <section>
        <Container>
          <h2>Resume</h2>
          <p style={{ marginTop: "var(--spacing-element)" }}>
            Want the full details? Connect with me on LinkedIn or email chyeh12@uw.edu for my resume.
          </p>
          <div style={{ marginTop: "var(--spacing-block)", display: "flex", gap: "var(--spacing-block)", flexWrap: "wrap" }}>
            {/* TODO: re-enable once a public resume (no phone/personal email) is in public/resume.pdf
            <a href="/resume.pdf" target="_blank" rel="noopener noreferrer">
              Download resume (PDF)
            </a>
            */}
            <a href="mailto:chyeh12@uw.edu">Email me</a>
            <a href="https://www.linkedin.com/in/teresa-yeh" target="_blank" rel="noopener noreferrer">
              View LinkedIn profile
            </a>
          </div>
        </Container>
      </section>
    </article>
  );
}
