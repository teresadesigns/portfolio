import type { Metadata } from "next";
import { Container } from "@/components/container";
import { PageHeader, Section } from "@/components/section";

export const metadata: Metadata = {
  title: "About",
  alternates: { canonical: "/about" },
  description:
    "Teresa Yeh is a UX researcher and MS HCDE student at the University of Washington, focused on healthcare, behavior change, and long-term adoption.",
};

export default function AboutPage() {
  return (
    <Container size="wide" padded>
      <PageHeader
        meta={["Teresa Yeh", "About", "UX Researcher", "MS HCDE, University of Washington"]}
        title="About"
      />

      <Section label="Intro" num="01">
        <div className="about-intro">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/about/teresa.jpg" alt="Portrait of Teresa Yeh" />
          <div>
            <p className="about-lead">
            Hi, I&apos;m Teresa. I&apos;m a UX researcher and product designer focused on
            healthcare and behavior change — on what makes solutions actually reach
            the people they&apos;re built for, and sustain a place in their lives.
          </p>
          <p className="about-p">
            I study what stands between a person and the support they need. Sometimes
            it&apos;s awareness and access. Sometimes, I&apos;ve learned, it&apos;s the design itself.
          </p>
          </div>
        </div>
      </Section>

      <Section label="Journey" num="02">
        <h2 className="sec-title">Why well-designed solutions go unused</h2>
          <p className="about-p">
            I trained in industrial design in Taiwan (B.Des &amp; M.Des, Tatung University),
            where one question kept unsettling me: why are so many well-designed solutions
            never actually used? Working across assistive technology, healthcare, and a
            humanitarian toolkit for communities in Kenya, I kept seeing the same pattern —
            the most sophisticated designs failed to get adopted, while simpler ones that
            accounted for real constraints (budget, supply chains, existing workflows)
            were the ones that actually reached people.
          </p>
          <p className="about-p">
            That question became personal watching my grandmother — a farmer&apos;s wife who
            learned to read as an adult and took painting classes in her later years —
            slowly withdraw after my grandfather passed, until Parkinson&apos;s and dementia
            took hold. By the time she could no longer remember my name, the window for
            early intervention had long passed. The gap wasn&apos;t in whether treatment
            existed. It was in everything surrounding the moment a person or family
            needed to act.
          </p>
          <p className="about-p">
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
      </Section>

      <Section label="Values & mindset" num="03">
          <p className="about-p">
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
      </Section>

      <Section label="Skills & expertise" num="04">
          <div style={{ marginTop: "var(--spacing-block)", display: "flex", flexDirection: "column", gap: "var(--spacing-block)" }}>
            <div>
              <h3 className="about-h3">Research methods</h3>
              <p className="about-p" style={{ marginTop: "6px" }}>
                Mixed-methods research design · Usability testing &amp; moderation · User interviews ·
                Survey design · Thematic analysis · Accessibility audits · Statistical analysis
                (Spearman&apos;s, Mann-Whitney U, SEM)
              </p>
            </div>
            <div>
              <h3 className="about-h3">Tools</h3>
              <p className="about-p" style={{ marginTop: "6px" }}>
                Atlas.ti · NVivo · SmartPLS · Python &amp; Excel (analysis &amp; visualization) ·
                Tableau · Figma
              </p>
            </div>
            <div>
              <h3 className="about-h3">Domains</h3>
              <p className="about-p" style={{ marginTop: "6px" }}>
                Healthcare · Behavior change · Accessibility · Aging &amp; rehabilitation ·
                Assistive technology
              </p>
            </div>
          </div>
      </Section>

      <Section label="Resume" num="05">
          <p className="about-p" style={{ marginTop: 0 }}>
            Want the full details? Download my resume or connect with me on LinkedIn.
          </p>
          <div style={{ marginTop: "var(--spacing-block)", display: "flex", gap: "var(--spacing-block)", flexWrap: "wrap" }}>
            <a className="sec-link" style={{ marginTop: 0, borderBottom: "none" }} href="/resume.pdf" target="_blank" rel="noopener noreferrer">
              Download resume (PDF)
            </a>
            <a className="sec-link" style={{ marginTop: 0, borderBottom: "none" }} href="mailto:chyeh12@uw.edu">Email me</a>
            <a className="sec-link" style={{ marginTop: 0, borderBottom: "none" }} href="https://www.linkedin.com/in/teresa-yeh" target="_blank" rel="noopener noreferrer">
              View LinkedIn profile
            </a>
          </div>
      </Section>
    </Container>
  );
}
