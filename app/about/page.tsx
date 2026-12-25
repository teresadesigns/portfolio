import { pageMetadata } from "@/lib/seo";
import { Container } from "@/components/container";
import { PageHeader, Section } from "@/components/section";

export const metadata = pageMetadata({
  path: "/about",
  title: "About",
  description:
    "Teresa Yeh is a UX researcher and MS HCDE student at the University of Washington, focused on healthcare, behavior change, and long-term adoption.",
});

export default function AboutPage() {
  return (
    <Container size="wide" padded>
      <PageHeader
        title="About"
      />

      <Section label="Intro" num="01">
        <div className="about-intro">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/about/teresa.jpg" alt="Portrait of Teresa Yeh" />
          <div>
            <p className="about-lead">
            Hi, I&apos;m Teresa. I&apos;m a UX researcher focused on healthcare and behavior
            change. I study why people do or don&apos;t keep using things meant to help them.
          </p>
          <p className="about-p">
            Sometimes the barrier is awareness or access. Sometimes, I&apos;ve learned, it&apos;s the
            design itself.
          </p>
          </div>
        </div>
      </Section>

      <Section label="Journey" num="02">
        <h2 className="sec-title">Why well-designed solutions go unused</h2>
          <p className="about-p">
            I trained in industrial design in Taiwan (B.Des &amp; M.Des, Tatung University),
            where one question kept bothering me: why do so many well-designed solutions go
            unused? Working across assistive technology, healthcare, and a
            humanitarian toolkit for communities in Kenya, I kept seeing simpler
            designs reach people because they accounted for budgets, supply chains and existing
            workflows.
          </p>
          <p className="about-p">
            That question became personal with my grandmother, a farmer&apos;s wife who
            learned to read as an adult and took painting classes in her later years. After my
            grandfather passed, I watched her slowly withdraw, until Parkinson&apos;s and dementia
            took hold. By the time she could no longer remember my name, the window for
            early intervention had long passed. Treatment existed. Knowing when and how to act was the hard part.
          </p>
          <p className="about-p">
            My master&apos;s thesis put that question to the test: I designed a biofeedback
            swallowing-training prototype for older adults, grounded in Flow Theory and
            speech-therapist interviews. The prototype worked as a research tool, but user
            testing revealed the motivational logic was mine, not theirs. Older adults brought their own rhythms,
            their own reasons, their own definitions of what mattered. I realized I needed
            stronger research skills than industrial design had given me, which brought me to the M.S. in Human Centered Design &amp; Engineering at the
            University of Washington.
          </p>
      </Section>

      <Section label="Values & mindset" num="03">
          <p className="about-p">
            I&apos;m drawn to problems with long-term consequences: health behavior, daily habits
            and well-being. I look for the root cause before the solution, and for long-term use over novelty.
          </p>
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
            <a className="sec-link" style={{ marginTop: 0, borderBottom: "none" }} href="mailto:teresa.yeh1999@gmail.com">Email me</a>
            <a className="sec-link" style={{ marginTop: 0, borderBottom: "none" }} href="https://www.linkedin.com/in/teresa-yeh" target="_blank" rel="noopener noreferrer">
              View LinkedIn profile
            </a>
          </div>
      </Section>
    </Container>
  );
}
