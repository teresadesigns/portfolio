import type { ReactNode } from "react";
import { Container } from "@/components/container";
import { NextProject } from "@/components/next-project";
import { CaseStudyHeader } from "@/components/case-study-header";
import { CaseStudyJsonLd, pageMetadata } from "@/lib/seo";

const path = "/work/spendsense";
const title = "SpendSense: a budget you can recover from";
const description =
  "UX research and design case study: 37 surveys, 9 interviews and a budgeting app prototype that helps people early in their careers recover after overspending.";

export const metadata = pageMetadata({ path, title, description, ownImage: true, type: "article" });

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
  fontSize: "13px",
};

function Figure({ src, alt, caption }: { src: string; alt: string; caption?: string }) {
  return (
    <figure style={{ margin: 0 }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} loading="lazy" style={{ width: "100%", height: "auto", display: "block", borderRadius: "4px" }} />
      {caption && <figcaption style={{ marginTop: "8px", color: "var(--foreground-muted)", fontSize: "13px" }}>{caption}</figcaption>}
    </figure>
  );
}


function Toggle({ summary, children }: { summary: string; children: ReactNode }) {
  return (
    <details style={{ borderTop: "1px solid var(--border)", paddingTop: "var(--spacing-inline)" }}>
      <summary style={{ cursor: "pointer", fontSize: "13px", color: "var(--foreground-muted)" }}>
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
      <CaseStudyJsonLd
        path={path}
        title={title}
        description={description}
        image="/work/spendsense/hero.jpg"
        about={["Personal finance", "Behavior change", "User interviews", "Survey research", "Mobile app design"]}
      />
      {/* Header */}
      <section>
        <Container>
          <CaseStudyHeader
            title="SpendSense: a budget you can recover from"
            role="UX Researcher. I owned synthesis and the Rebalance Budget flow."
            timeline="10 weeks, UW HCDE · Figma, Qualtrics, Google Slides"
            team="Team: Ashlesha Hadkar (PM and UX Designer), Michelle Tran (UX Researcher), Sifan Xue (Product and Visual Designer), and me"
            tags={["UX Research", "Fintech", "Behavior Change", "Mobile"]}
            lede="Most budgeting tools make you feel guilty when you slip. SpendSense helps you rebalance and keep going."
          />
          <div style={{ marginTop: "var(--spacing-block)" }}>
            <Figure src="/work/spendsense/hero.jpg" alt="Four SpendSense app screens: goal setting, visual tracking, budget rebalance and the Sense-i assistant" />
          </div>
        </Container>
      </section>

      <section>
        <Container>
          <h2>At a glance</h2>
          <div className="ctar-glance">
            <div>
              <h3>The problem</h3>
              <p>
                People early in their careers set a budget, go over it, feel guilty, and lose track. We designed for the moment
                after they overspend.
              </p>
            </div>
            <div>
              <h3>What we did</h3>
              <p>Surveyed 37 people, interviewed 9, and tested the design with 3.</p>
            </div>
            <div>
              <h3>What we made</h3>
              <p>
                A mobile app prototype. When a category goes over, it suggests where to move money from, so the budget still
                works.
              </p>
            </div>
            <div>
              <h3>What I owned</h3>
              <p>
                The survey and interview script, one interview, the synthesis, one usability session, and the Rebalance Budget
                flow end to end.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <section>
        <Container>
          <h2>The problem</h2>
          <p className="cs-lead">
            Overspending is normal. Family visits, you eat out more, you treat them. Many tools treat that as failure.
          </p>
          <p className="ctar-p">
            We focused on people with 0 to 3 years of work experience, who are managing their own money for the first time.
            Budgeting tools fell short for them in four ways:
          </p>
          <dl className="cs-rows">
            <div><dt>Guilt</dt><dd>Going over budget feels like failure, and hard to recover from.</dd></div>
            <div><dt>Rigid structure</dt><dd>Real life doesn&apos;t follow a fixed system.</dd></div>
            <div><dt>Manual work</dt><dd>Logging and recalculating take time and energy people don&apos;t have.</dd></div>
            <div><dt>Cost</dt><dd>The more developed products charge money.</dd></div>
          </dl>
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
                more, and synthesized all 37 surveys and 9 interviews into themes. The two survey questions
                below were answered by 20 people.
              </p>
            </div>
            <div>
              <h3>What we heard</h3>
              <ul style={{ marginTop: "var(--spacing-inline)" }}>
                <li style={{ marginTop: "var(--spacing-inline)" }}>
                  <strong>Areas to improve</strong> (Q26, n=20): 60% major purchases, 45%
                  budgeting, 40% saving. Investing ranked highest (75%), but we left it out of scope to
                  focus on day-to-day spending.
                </li>
                <li style={{ marginTop: "var(--spacing-inline)" }}>
                  <strong>Challenges with long-term financial goals</strong> (Q27, n=20, pick all that apply): impulse buying
                  50%, inconsistent habits 45%, not knowing where to start 40%, lack of time or mental
                  energy 40%, boring or complicated tools 35%.
                </li>
                <li style={{ marginTop: "var(--spacing-inline)" }}>
                  <strong>Key finding from affinity mapping:</strong> people lacked awareness of their own
                  spending.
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
              <Figure src="/work/spendsense/survey.jpg" alt="Survey results for Q27: challenges people face working toward financial goals" caption="Survey, Q27: challenges with long-term financial planning and goals (n=20)" />
            </Toggle>
          </div>
        </Container>
      </section>

      {/* The reframe */}
      <section>
        <Container>
          <h2>The reframe</h2>
          <div style={stack}>
            <p className="cs-lead">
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
              <p style={{ ...muted, fontSize: "13px" }}>Decision 1 · My flow</p>
              <h3 style={{ marginTop: "4px" }}>Reflect before rebalancing</h3>
              <div style={{ marginTop: "var(--spacing-inline)", display: "flex", flexDirection: "column", gap: "var(--spacing-inline)" }}>
                <Labeled label="What:">
                  When a category goes over budget, the user starts with an emotion check-in (&ldquo;How do
                  you feel about overspending?&rdquo;), then &ldquo;I overspent because...&rdquo;, then
                  rebalances.
                </Labeled>
                <Labeled label="Why:">
                  people lacked awareness of their own spending. Moving money fixes this month&apos;s number, and
                  reflection is how someone notices the pattern behind it.
                </Labeled>
                <Labeled label="Tone:">
                  I wrote it to say &ldquo;it&apos;s okay, life happens.&rdquo; Our anchor user felt guilty after
                  overspending, so recovery had to feel safe.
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
              <p style={{ ...muted, fontSize: "13px" }}>Decision 2</p>
              <h3 style={{ marginTop: "4px" }}>Set intentions, not math</h3>
              <div style={{ marginTop: "var(--spacing-inline)", display: "flex", flexDirection: "column", gap: "var(--spacing-inline)" }}>
                <p>
                  Users choose up to three categories to be mindful of, choose an approach (Flexible,
                  Balanced or Guided), and set an intention: reduce frequency, pause impulse buys, or just
                  track it.
                </p>
                <Labeled label="Why:">
                  lack of time and not knowing where to start were each named by 40% in the survey (n=20).
                </Labeled>
              </div>
            </div>

            <div>
              <p style={{ ...muted, fontSize: "13px" }}>Decision 3</p>
              <h3 style={{ marginTop: "4px" }}>Sense-i by default, human buddy optional</h3>
              <div style={{ marginTop: "var(--spacing-inline)", display: "flex", flexDirection: "column", gap: "var(--spacing-inline)" }}>
                <p>
                  Sense-i is the private, always-on support. People can also invite someone they trust as a
                  money mentor.
                </p>
                <Labeled label="Why:">
                  money is private for some people. The mentor idea came from a teammate who talks money
                  with her brother, so we made it optional and tested it.
                </Labeled>
                <Labeled label="Tradeoff:">
                  privacy vs. accountability, so the human buddy is opt-in and chosen by the user.
                </Labeled>
              </div>
            </div>

            <div>
              <p style={{ ...muted, fontSize: "13px" }}>Decision 4</p>
              <h3 style={{ marginTop: "4px" }}>Mobile first (iOS, Apple HIG)</h3>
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
            <blockquote className="ctar-quote" style={{ margin: 0 }}>
              <p>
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
                This tests the core idea, that people keep tracking when recovery feels safe.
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
                Lapses are part of rehab, medication and exercise too. I would bring the same question to health: what
                happens on the day after someone stops?
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* Navigation */}
      <section>
        <Container>
          <nav className="ctar-endnav" aria-label="More case studies">
            <NextProject current="/work/spendsense" />
          </nav>
        </Container>
      </section>
    </article>
  );
}
