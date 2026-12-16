import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Container } from "@/components/container";
import { CaseStudyToc } from "@/components/case-study-toc";
import { NextProject } from "@/components/next-project";
import { CaseStudyHeader } from "@/components/case-study-header";

export const metadata: Metadata = {
  title: "SpendSense",
  alternates: { canonical: "/work/spendsense" },
  description:
    "SpendSense: a budget you can recover from. A mobile budgeting app that helps early-career professionals rebalance after overspending, without guilt.",
};

const stack: React.CSSProperties = {
  marginTop: "var(--spacing-block)",
  display: "flex",
  flexDirection: "column",
  gap: "var(--spacing-block)",
};

const muted: React.CSSProperties = {
  color: "var(--foreground-muted)",
};

const note: React.CSSProperties = {
  marginTop: "var(--spacing-element)",
  color: "var(--foreground-muted)",
  fontSize: "0.875rem",
};

function Figure({ src, alt, caption }: { src: string; alt: string; caption?: string }) {
  return (
    <figure style={{ margin: 0 }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} loading="lazy" style={{ width: "100%", height: "auto", display: "block", borderRadius: "4px" }} />
      {caption && <figcaption style={{ marginTop: "0.5rem", color: "var(--foreground-muted)", fontSize: "0.875rem" }}>{caption}</figcaption>}
    </figure>
  );
}


function Toggle({ summary, children }: { summary: string; children: ReactNode }) {
  return (
    <details style={{ borderTop: "1px solid var(--border)", paddingTop: "var(--spacing-inline)" }}>
      <summary style={{ cursor: "pointer", fontSize: "0.875rem", color: "var(--foreground-muted)" }}>
        {summary}
      </summary>
      <div style={{ marginTop: "var(--spacing-element)", display: "flex", flexDirection: "column", gap: "var(--spacing-element)" }}>
        {children}
      </div>
    </details>
  );
}

function Labeled({ label, children }: { label: string; children: ReactNode }) {
  return (
    <p>
      <strong>{label}</strong> {children}
    </p>
  );
}

export default function SpendSenseCaseStudy() {
  return (
    <article className="case-study">
      <CaseStudyToc />
      {/* Header */}
      <section>
        <Container>
          <CaseStudyHeader
            title="SpendSense: a budget you can recover from"
            role="UX Researcher. I owned synthesis and the Rebalance Budget flow."
            timeline="10 weeks, UW HCDE · Figma, Qualtrics, Google Slides"
            team="Team: Ashlesha Hadkar (PM and UX Designer), Michelle Tran (UX Researcher), Sifan Xue (Product and Visual Designer), and me"
            tags={["UX Research", "Fintech", "Behavior Change", "Mobile"]}
          />
          <p style={{ marginTop: "var(--spacing-block)", fontSize: "1.125rem" }}>
            Most budgeting tools make you feel guilty when you slip. SpendSense helps you rebalance and
            keep going.
          </p>
          <div style={{ marginTop: "var(--spacing-block)" }}>
            <Figure src="/work/spendsense/hero.jpg" alt="Four SpendSense app screens: goal setting, visual tracking, budget rebalance and the Sense-i assistant" />
          </div>
        </Container>
      </section>

      {/* TL;DR */}
      <section>
        <Container>
          <h2>TL;DR</h2>
          <div style={stack}>
            <div>
              <h3>Problem</h3>
              <p style={{ marginTop: "var(--spacing-inline)" }}>
                Early-career professionals are managing their own money for the first time. Existing tools
                either make them feel guilty when they overspend, lock them into a fixed structure, need
                heavy manual work, or cost money. So people stop tracking.
              </p>
            </div>
            <div>
              <h3>Insight</h3>
              <p style={{ marginTop: "var(--spacing-inline)" }}>
                Overspending is normal. Family visits, you eat out more, you treat them. That isn&apos;t
                failure, but most tools treat it like it is, and that&apos;s when people quit.
              </p>
            </div>
            <div>
              <h3>What we built</h3>
              <p style={{ marginTop: "var(--spacing-inline)" }}>
                A mobile app with two core parts. First, intentional goal setting: you split your income
                between savings and day-to-day spending, over whatever period works for you. Second, a
                Rebalance flow: when a category goes over, SpendSense suggests where to move money from,
                so you stay in budget without doing the math and without guilt.
              </p>
            </div>
            <div>
              <h3>Why it matters</h3>
              <p style={{ marginTop: "var(--spacing-inline)" }}>
                Each rebalance shows you which categories you tend to overspend in. Recovery becomes how
                people build awareness, instead of the moment they give up.
              </p>
            </div>
            <div>
              <h3>What I owned</h3>
              <p style={{ marginTop: "var(--spacing-inline)" }}>
                The survey and interview script, one interview plus notes on two more, the synthesis,
                design critique, one usability session, and the Rebalance Budget flow end to end.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* The problem */}
      <section>
        <Container>
          <h2>The problem</h2>
          <div style={stack}>
            <div>
              <p>
                Early-career professionals (0 to 3 years of work) are handling money on their own for the
                first time. There are plenty of budgeting tools, from spreadsheets to apps. They tend to
                fail in one of four ways:
              </p>
              <ul style={{ marginTop: "var(--spacing-inline)" }}>
                <li style={{ marginTop: "var(--spacing-inline)" }}>
                  <strong>Guilt.</strong> Going over budget feels like failure, so it feels unrecoverable.
                </li>
                <li style={{ marginTop: "var(--spacing-inline)" }}>
                  <strong>Rigid structure.</strong> A fixed system to follow, which real life doesn&apos;t fit.
                </li>
                <li style={{ marginTop: "var(--spacing-inline)" }}>
                  <strong>Heavy manual work.</strong> Logging and recalculating take time and energy people
                  don&apos;t have.
                </li>
                <li style={{ marginTop: "var(--spacing-inline)" }}>
                  <strong>Cost.</strong> The more developed products charge money.
                </li>
              </ul>
              <p style={{ marginTop: "var(--spacing-element)" }}>
                The result: tracking is hard to keep up. One slip, like a family visit that means eating
                out all week, and people stop tracking altogether.
              </p>
              <p style={{ marginTop: "var(--spacing-element)", fontSize: "1.125rem", fontWeight: 600 }}>
                The real problem isn&apos;t overspending. It&apos;s that no tool helps you recover from it.
              </p>
            </div>
            <div>
              <h3>Evidence</h3>
              <p style={{ marginTop: "var(--spacing-inline)" }}>
                Synthesis surfaced a recurring pattern, captured in the Planner Who Falls Off archetype:
                people set budgets, forget to check them, and feel guilty after overspending.
              </p>
              <p style={{ marginTop: "var(--spacing-element)" }}>
                In the survey (Q27, n=20), 45% named inconsistent habits as a challenge, and 35% named
                boring or complicated tools.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* Research */}
      <section>
        <Container>
          <h2>Research</h2>
          <div style={stack}>
            <div>
              <h3>What I did</h3>
              <p style={{ marginTop: "var(--spacing-inline)" }}>
                I designed the survey and interview script, ran one of the 9 interviews, took notes on two
                more, and synthesized all 37 surveys and 9 interviews into themes.
              </p>
            </div>
            <div>
              <h3>What we heard</h3>
              <ul style={{ marginTop: "var(--spacing-inline)" }}>
                <li style={{ marginTop: "var(--spacing-inline)" }}>
                  <strong>Areas to improve</strong> (Qualtrics Q26, n=20): 60% major purchases, 45%
                  budgeting, 40% saving. Investing ranked highest (75%), but we left it out of scope to
                  focus on day-to-day spending.
                </li>
                <li style={{ marginTop: "var(--spacing-inline)" }}>
                  <strong>Pain points</strong> (Qualtrics Q27, n=20, pick all that apply): impulse buying
                  50%, inconsistent habits 45%, not knowing where to start 40%, lack of time or mental
                  energy 40%, boring or complicated tools 35%.
                </li>
                <li style={{ marginTop: "var(--spacing-inline)" }}>
                  <strong>Key finding from affinity mapping:</strong> users lack awareness of their own
                  spending, and the market doesn&apos;t address it.
                </li>
              </ul>
            </div>
            <div>
              <h3>Archetypes</h3>
              <p style={{ marginTop: "var(--spacing-inline)" }}>
                The Overwhelmed Starter, the Social Spender, the Planner Who Falls Off, the Goal-Driven
                Saver.
              </p>
              <p style={{ marginTop: "var(--spacing-element)" }}>
                <strong>Anchor user: the Planner Who Falls Off.</strong> They set budgets, forget to check
                them, feel guilty after overspending, and need support to recover.
              </p>
            </div>
            <Toggle summary="Affinity map and full survey chart">
              <Figure src="/work/spendsense/affinity.jpg" alt="Affinity map of survey and interview findings" caption="Affinity map" />
              <Figure src="/work/spendsense/survey.jpg" alt="Survey results for Q27: challenges people face working toward financial goals" caption="Survey, Q27: challenges with financial goals" />
            </Toggle>
          </div>
        </Container>
      </section>

      {/* The reframe */}
      <section>
        <Container>
          <h2>The reframe</h2>
          <div style={stack}>
            <p style={{ fontSize: "1.125rem" }}>
              How might we help early-career professionals build awareness of their spending and support
              them in saving toward their goals?
            </p>
            <Labeled label="Focus:">
              mindfulness and ownership across three behaviors: spending habits, budgeting and setting goals.
            </Labeled>
            <Labeled label="Concept choice:">
              from early sketches (money plant, smart wallet, reminders and others), we chose
              habit-building with everyday impact over gadgets.
            </Labeled>
          </div>
        </Container>
      </section>

      {/* Key decisions */}
      <section>
        <Container>
          <h2>Key decisions</h2>
          <div style={stack}>
            <div>
              <p style={{ ...muted, fontSize: "0.875rem" }}>Decision 1 · My flow</p>
              <h3 style={{ marginTop: "0.25rem" }}>Reflect before rebalancing</h3>
              <div style={{ marginTop: "var(--spacing-inline)", display: "flex", flexDirection: "column", gap: "var(--spacing-inline)" }}>
                <Labeled label="What:">
                  When a category goes over budget, the user starts with an emotion check-in (&ldquo;How do
                  you feel about overspending?&rdquo;), then &ldquo;I overspent because...&rdquo;, then
                  rebalances.
                </Labeled>
                <Labeled label="Why:">
                  Research showed awareness was the missing piece. Rebalancing without reflection fixes the
                  number but not the habit.
                </Labeled>
                <Labeled label="Tone:">
                  I wrote it to say &ldquo;it&apos;s okay, life happens.&rdquo; Guilt makes people quit, so
                  recovery has to feel safe.
                </Labeled>
                <Labeled label="Tradeoff:">
                  an extra step before the fix. Reflection can be skipped, so it never blocks anyone.
                </Labeled>
              </div>
              <div style={{ marginTop: "var(--spacing-element)" }}>
                <Figure src="/work/spendsense/flows.jpg" alt="Two key flows: intention setting, and supportive recovery after overspending (emotion check-in, rebalance suggestions, choose plan, confirm)" />
              </div>
            </div>

            <div>
              <p style={{ ...muted, fontSize: "0.875rem" }}>Decision 2</p>
              <h3 style={{ marginTop: "0.25rem" }}>Set intentions, not math</h3>
              <div style={{ marginTop: "var(--spacing-inline)", display: "flex", flexDirection: "column", gap: "var(--spacing-inline)" }}>
                <p>
                  Users choose up to three categories to be mindful of, choose an approach (Flexible,
                  Balanced or Guided), and set an intention: reduce frequency, pause impulse buys, or just
                  track it.
                </p>
                <Labeled label="Why:">
                  lack of time and not knowing where to start were top pain points.
                </Labeled>
              </div>
            </div>

            <div>
              <p style={{ ...muted, fontSize: "0.875rem" }}>Decision 3</p>
              <h3 style={{ marginTop: "0.25rem" }}>Sense-i by default, human buddy optional</h3>
              <div style={{ marginTop: "var(--spacing-inline)", display: "flex", flexDirection: "column", gap: "var(--spacing-inline)" }}>
                <p>
                  Sense-i is the private, always-on support. People can also invite someone they trust as a
                  money mentor.
                </p>
                <Labeled label="Why:">
                  some people want privacy. Others, like a teammate who talks money with her brother, want
                  a trusted mentor.
                </Labeled>
                <Labeled label="Tradeoff:">
                  privacy vs. accountability, so the human buddy is opt-in and chosen by the user.
                </Labeled>
              </div>
            </div>

            <div>
              <p style={{ ...muted, fontSize: "0.875rem" }}>Decision 4</p>
              <h3 style={{ marginTop: "0.25rem" }}>Mobile first (iOS, Apple HIG)</h3>
              <p style={{ marginTop: "var(--spacing-inline)" }}>Spending decisions happen on the go.</p>
            </div>
          </div>
        </Container>
      </section>

      {/* Testing and iteration */}
      <section>
        <Container>
          <h2>Testing and iteration</h2>
          <div style={stack}>
            <div>
              <Labeled label="What I did:">I ran one of the usability sessions.</Labeled>
              <p style={{ marginTop: "var(--spacing-element)" }}>
                <strong>Setup:</strong> one round, 3 early-career users, 2 scenarios. Scenario 1 tested the
                support buddy flow. Scenario 2 tested rebalancing a budget into a different category.
              </p>
            </div>
            <div>
              <h3>What we heard</h3>
              <ul style={{ marginTop: "var(--spacing-inline)" }}>
                <li>2 of 3 preferred a visual way to track progress and expenses.</li>
                <li>2 of 3 were confused by missing details, which slowed decisions.</li>
                <li>2 of 3 suggested categorization for quicker skimming and clarity.</li>
                <li>1 of 3 wanted to share all plan options with a support buddy.</li>
              </ul>
            </div>
            <div>
              <h3>What we changed</h3>
              <ul style={{ marginTop: "var(--spacing-inline)" }}>
                <li>Clearer text</li>
                <li>Simpler actions</li>
                <li>More flexible and inclusive reflection</li>
                <li>More visuals for spending</li>
                <li>Smoother onboarding</li>
              </ul>
              <p style={note}>This was a small sample (3 users), so treat these as directional signals.</p>
            </div>
            <div>
              <h3>Before and after</h3>
              <div
                style={{
                  marginTop: "var(--spacing-element)",
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 220px), 1fr))",
                  gap: "var(--spacing-element)",
                }}
              >
                <Figure src="/work/spendsense/lofi.jpg" alt="Low-fidelity balance and budget screens" caption="Lo-fi" />
                <Figure src="/work/spendsense/hifi-rebalance.jpg" alt="High-fidelity Budget Rebalanced screen" caption="Hi-fi" />
              </div>
              <p style={note}>Visuals by the team&apos;s designers.</p>
            </div>
          </div>
        </Container>
      </section>

      {/* Final design */}
      <section>
        <Container>
          <h2>Final design</h2>
          <div style={stack}>
            <ul>
              <li style={{ marginTop: "var(--spacing-inline)" }}>
                <strong>Goal setting:</strong> weekly, long-term and achievements.
              </li>
              <li style={{ marginTop: "var(--spacing-inline)" }}>
                <strong>Visual tracking:</strong> monthly ring, daily spends, categories over budget.
              </li>
              <li style={{ marginTop: "var(--spacing-inline)" }}>
                <strong>Budget rebalance:</strong> &ldquo;What changed&rdquo; summary, money borrowed from
                another category.
              </li>
              <li style={{ marginTop: "var(--spacing-inline)" }}>
                <strong>Sense-i:</strong> AI buddy with quick actions.
              </li>
            </ul>
            <p>
              <a href="https://www.figma.com/make/pnGPe2xOxvLVFbHuznLGYX/Comprehensive-Budget-App?node-id=0-1" target="_blank" rel="noopener noreferrer">
                Try the Figma prototype ↗
              </a>
            </p>
            <blockquote
              style={{
                margin: 0,
                paddingLeft: "var(--spacing-element)",
                borderLeft: "2px solid var(--border)",
              }}
            >
              <p style={{ fontSize: "1.125rem" }}>
                &ldquo;I like how these features are informing me what I can do better... I believe with
                these features, I will improve over time.&rdquo;
              </p>
              <p style={{ ...note, marginTop: "var(--spacing-inline)" }}>Usability test participant</p>
            </blockquote>
          </div>
        </Container>
      </section>

      {/* Build-ready handoff */}
      <section>
        <Container>
          <h2>Build-ready handoff</h2>
          <div style={stack}>
            <p>
              The team wrote a design spec for developers: scope, IA, user flows, interaction requirements,
              and the visual system (Apercu Pro and DM Sans, dark teal #0D4D4D, mint, blue, yellow). My
              part is the Rebalance Budget flow, which appears in the spec.
            </p>
          </div>
        </Container>
      </section>

      {/* Measuring success */}
      <section>
        <Container>
          <h2>How we&apos;d measure success</h2>
          <div style={stack}>
            <p style={muted}>SpendSense wasn&apos;t launched, so these are proposed metrics, not results.</p>
            <div>
              <h3>Main metric: tracking after overspending</h3>
              <p style={{ marginTop: "var(--spacing-inline)" }}>
                Of users who go over budget in a category, how many are still tracking the following week?
                This tests the core idea: if recovery feels safe, people don&apos;t quit.
              </p>
            </div>
            <div>
              <h3>Supporting metric: rebalance completion rate</h3>
              <p style={{ marginTop: "var(--spacing-inline)" }}>
                Of users who start the Rebalance flow, how many finish it?
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* Reflection */}
      <section>
        <Container>
          <h2>Reflection</h2>
          <div style={stack}>
            <div>
              <h3>Limits</h3>
              <p style={{ marginTop: "var(--spacing-inline)" }}>
                10 weeks, 3 test users, and no finance experts on the team.
              </p>
            </div>
            <div>
              <h3>Out of scope</h3>
              <p style={{ marginTop: "var(--spacing-inline)" }}>
                Financial education for young workers (401k, emergency fund), and more personalized
                reflection, like a visual map of progress since day one.
              </p>
            </div>
            <div>
              <h3>What I&apos;d do next</h3>
              <p style={{ marginTop: "var(--spacing-inline)" }}>
                Talk to financial advisors, and test whether reflection actually changes behavior over time.
              </p>
            </div>
            <div>
              <h3>What carries over</h3>
              <p style={{ marginTop: "var(--spacing-inline)" }}>
                Designing for relapse and recovery applies directly to health behavior change, like rehab
                and mobile health.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* Navigation */}
      <section>
        <Container>
          <nav
            style={{
              marginTop: "var(--spacing-block)",
              paddingTop: "var(--spacing-block)",
              borderTop: "1px solid var(--border)",
              display: "flex",
              justifyContent: "space-between",
              gap: "var(--spacing-block)",
              flexWrap: "wrap",
            }}
          >
            <NextProject current="/work/spendsense" />
          </nav>
        </Container>
      </section>
    </article>
  );
}
