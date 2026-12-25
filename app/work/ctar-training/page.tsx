import { Container } from "@/components/container";
import { NextProject } from "@/components/next-project";
import { CaseStudyHeader } from "@/components/case-study-header";
import { CaseStudyJsonLd, pageMetadata } from "@/lib/seo";

const path = "/work/ctar-training";
const title = "The Adoption Gap: Why Older Adults Don't Keep Training";
const description =
  "UX research case study on preventive swallowing exercise (CTAR): a biofeedback game, 30 adults aged 50+, a questionnaire model and interviews on what would make people keep training.";

export const metadata = pageMetadata({ path, title, description, ownImage: true, type: "article" });

// Every fact below comes from Teresa's thesis write-ups (the June 2026 draft,
// the earlier project-4 page and her résumé). Numbers not in those sources are
// deliberately left out: see the verification list in the handoff notes.

const flow = [
  { title: "Chin tuck", body: "The person presses their chin down against the device" },
  { title: "Sensor", body: "Measures how far the chin moves against the resistance" },
  { title: "Arduino", body: "Turns raw readings into a few levels the game can use" },
  { title: "Game", body: "The character moves at once, giving instant feedback" },
];

const steps = [
  { n: "1", title: "Theory and literature", body: "Flow Theory and the PAT model, plus research on games in rehabilitation" },
  { n: "2", title: "Therapist interviews", body: "Four speech therapists on the exercise, safe thresholds and who could take part" },
  { n: "3", title: "Build the instrument", body: "Sensor device with the engineers, game with a design studio, then calibration" },
  { n: "4", title: "Sessions", body: "30 adults used the system, then a 27-item questionnaire and an interview" },
  { n: "5", title: "Analysis", body: "PLS-SEM in SmartPLS, read against the interviews" },
];

const predictors = [
  { name: "Intrinsic motivation", note: "0.788, strongest", strong: true },
  { name: "Self-efficacy", note: "weaker" },
  { name: "Clear goals", note: "negative" },
  { name: "Unambiguous feedback", note: "weaker" },
  { name: "Ease of use", note: "weaker" },
  { name: "Challenge–skill balance", note: "weaker" },
];

const findings = [
  {
    title: "Enjoying a session wasn't the same as wanting to continue",
    quote: "I can see myself using it, but I'll only use it when I really need it.",
    evidence: "Participants found the game engaging, yet tied future use to a time when they would need it.",
    meaning: "Without a felt need, a good session didn't become a reason to train.",
    implication: "Give people a reason to start that doesn't depend on having symptoms.",
  },
  {
    title: "People who already looked after their health were the most interested",
    quote: "I've been massaging my chin muscles before eating nowadays. Where can I get this system?",
    evidence: "Interest was highest among participants who already had health-maintenance habits.",
    meaning: "Their interest seemed to come from an existing habit of preventive care more than from the game.",
    implication: "Reach people through health routines they already have.",
  },
  {
    title: "A clinician's recommendation was what would make them start",
    evidence:
      "A common answer to whether they would use the system was that they would if a doctor or therapist recommended it.",
    meaning: "For these participants, starting looked like a health decision, so clinical advice belongs inside the design.",
    implication: "Explore onboarding that starts with a clinician.",
  },
  {
    title: "Setup competed with the exercise",
    quote: "I might need a tech person or my kids to help me.",
    evidence:
      "Even participants who enjoyed the session named setup as a barrier. One said a simple mechanical device used while watching TV would fit daily life better. Another wanted content matched to their interests, like classical music.",
    meaning: "The computer, device and game added a task of their own before training began. They wanted training that fit their evening more than they wanted a better game.",
    implication: "Cut setup steps, and fit training into what people already do.",
  },
];

const nextSteps = [
  "Let people use the system at home for several weeks, and compare the usage logs it already records with what they said they intended.",
  "Include people with early swallowing difficulty.",
  "Test a clinician-led onboarding path.",
  "Measure adherence over time before claiming any clinical benefit.",
];

const shifts = [
  {
    title: "Enjoyment wasn’t enough",
    after: "The game helps during a session. Coming back depends on a reason to start, the effort of setup and fitting into the day.",
    before: "A more absorbing game keeps people training.",
  },
  {
    title: "Motivation outweighed confidence",
    after: "Enjoying the training for its own sake had a much stronger link to flow.",
    before: "Confidence with the device would be one of the stronger drivers.",
  },
  {
    title: "Setup and referral are part of the product",
    after: "Who recommends it, who sets it up and when it gets used shape whether anyone starts.",
    before: "If I got engagement right, continued use would follow.",
  },
];

const recommendations = [
  {
    title: "Cut the setup",
    evidence: "Setup needed help from family or a “tech person”",
    rec: "Reduce setup to as few steps as possible, so someone can start a session on their own.",
  },
  {
    title: "Fit into routines",
    evidence: "Preference for training during routines, like watching TV",
    rec: "Explore a simpler device that works alongside everyday activities instead of at a computer.",
  },
  {
    title: "Start with a clinician",
    evidence: "Willingness to start depended on a clinician's recommendation",
    rec: "Explore clinician-supported onboarding, for example lending the device through hospitals and therapy clinics, where staff can help with setup.",
  },
  {
    title: "Soften the targets",
    evidence: "Clear goals had a negative relationship with flow",
    rec: "Test gentler ways of presenting training targets.",
  },
  {
    title: "Offer more choice",
    evidence: "Wish for content matched to personal interests",
    rec: "Let people choose what they see and hear while they train.",
  },
];

function Quote({ children }: { children: string }) {
  return (
    <blockquote className="ctar-quote">
      <p>&ldquo;{children}&rdquo;</p>
    </blockquote>
  );
}

export default function CTARCaseStudy() {
  return (
    <article className="case-study">
      <CaseStudyJsonLd
        path={path}
        title={title}
        description={description}
        image="/work/ctar/cover.jpg"
        about={["Dysphagia", "Chin Tuck Against Resistance", "Healthy aging", "Biofeedback games", "Technology adoption"]}
      />

      {/* Hero */}
      <section>
        <Container>
          <CaseStudyHeader
            title="The Adoption Gap: Why Older Adults Don't Keep Training"
            lede="My master's thesis. I designed a biofeedback game around a swallowing exercise, had it built with engineers and a game studio, and used it to study what would make 30 adults aged 50 and over keep training before they have any symptoms."
            tags={["Mixed methods", "Healthy aging", "Behavior change", "Medical devices", "PLS-SEM"]}
            role="Lead researcher. I also defined the interaction design."
            timeline="Sep 2022 – Jun 2024 · Master's thesis, Tatung University"
            team="A mechanical engineering professor and two student engineers (device and sensor), a game design studio (game build), speech therapists (clinical input)"
            facts={[
              ["Participants", "30 adults aged 50+ with no diagnosed swallowing difficulty"],
              ["Methods", "Therapist interviews, prototype sessions, a 27-item questionnaire, interviews, PLS-SEM"],
            ]}
          />
        </Container>
      </section>

      {/* 01 */}
      <section>
        <Container>
          <h2>At a glance</h2>
          <div className="ctar-glance">
            <div>
              <h3>The problem</h3>
              <p>Swallowing exercises can help prevent decline, but people rarely keep doing them before they feel a need.</p>
            </div>
            <div>
              <h3>What I did</h3>
              <p>
                Designed a game you control with a chin exercise, tested it with 30 adults, and compared a questionnaire model
                with interviews.
              </p>
            </div>
            <div>
              <h3>What I found</h3>
              <p>
                Intrinsic motivation had by far the strongest link to flow, the feeling of being absorbed. But enjoying the game
                didn&apos;t mean wanting to continue. Setup, existing habits and a clinician&apos;s advice mattered too.
              </p>
            </div>
            <div>
              <h3>What changed</h3>
              <p>
                I stopped treating a more engaging game as the answer and started designing for setup, daily routines and the
                clinical relationship.
              </p>
            </div>
          </div>
          <p className="ctar-note ctar-glance-note">
            Co-authored paper presented at IEEE-ICASI 2025 in Tokyo. Also presented at the Journal of Design 2024
            conference, Taiwan.
          </p>
        </Container>
      </section>

      {/* 02 */}
      <section>
        <Container>
          <h2>The problem</h2>
          <p className="ctar-p">
            Dysphagia, or difficulty swallowing, becomes more common with age and affects nutrition, health and
            independence. By the time symptoms appear, the muscles involved have often already weakened, which is why
            preventive exercise matters.
          </p>
          <p className="ctar-p">
            One of these exercises is <strong>Chin Tuck Against Resistance (CTAR)</strong>. You tuck your chin toward your
            chest while pressing against something that pushes back, such as a rubber ball or a small device under the
            chin. It works the muscles under the chin that help you swallow.
          </p>
          <p className="ctar-p">
            The exercise itself is simple. Doing it regularly when nothing feels wrong yet is the hard part. That gave me my
            research question: what would make an older adult want to keep doing a preventive exercise that doesn&apos;t
            yet feel necessary?
          </p>
        </Container>
      </section>

      {/* 03 */}
      <section>
        <Container>
          <h2>What I assumed going in</h2>
          <p className="ctar-p">
            I believed that if training felt like a good game, people would want to come back. Two frameworks shaped how I
            built and tested that idea.
          </p>
          <p className="ctar-p">
            <strong>Flow Theory</strong> describes being absorbed in an activity: clear goals, immediate feedback and a
            challenge matched to your skill. It decided what the game had to do, such as respond to every chin tuck at once
            and raise the difficulty gradually, and which experiences the questionnaire measured.
          </p>
          <p className="ctar-p">
            The <strong>Person-Artifact-Task (PAT) model</strong> looks at how the person, the device and the task interact.
            It pushed me to measure the person&apos;s side, their motivation and confidence, next to the device and the task.
          </p>
          <h3 className="ctar-h3">My assumptions</h3>
          <ol className="cs-numlist">
            <li><span aria-hidden="true">1</span><div>A more absorbing session would lead to a stronger intention to keep training.</div></li>
            <li><span aria-hidden="true">2</span><div>Confidence in using the device (self-efficacy) would be one of the stronger drivers.</div></li>
            <li><span aria-hidden="true">3</span><div>If I got engagement right, continued use would follow.</div></li>
          </ol>
          <p className="ctar-p">
            The model was consistent with the first, for what people intended right after a session. The interviews
            complicated it, and the study challenged the other two.
          </p>
        </Container>
      </section>

      {/* 04 */}
      <section>
        <Container>
          <h2>What I built, and who built what</h2>
          <p className="ctar-p">
            I designed the system as a research instrument, not a finished product. The device is a modified Neckline
            Slimmer, a low-cost chin-resistance product speech therapists already use for CTAR. Each chin tuck moves the
            game character, so the exercise and the gameplay are the same action.
          </p>
          <h3 className="ctar-h3">How it works</h3>
          <ol className="cs-flow" aria-label="How one chin tuck becomes gameplay">
            {flow.map((f, i) => (
              <li key={f.title}>
                <span aria-hidden="true">{i + 1}</span>
                <strong>{f.title}</strong>
                {f.body}
              </li>
            ))}
          </ol>
          <h3 className="ctar-h3">Who built what</h3>
          <dl className="cs-rows cs-rows-ruled">
            <div>
              <dt>Me</dt>
              <dd>
                The research question and framework; performance thresholds from the literature and therapist interviews;
                the game&apos;s feedback logic, challenge progression and session structure; the questionnaire, recruitment,
                sessions, interviews and analysis.
              </dd>
            </div>
            <div>
              <dt>Engineers</dt>
              <dd>
                A mechanical engineering professor and two student engineers set the sensor specifications and built the
                physical prototype to my system requirements. We calibrated the sensor readings together.
              </dd>
            </div>
            <div>
              <dt>Game studio</dt>
              <dd>Built the game to my specifications, and we iterated on it together.</dd>
            </div>
            <div>
              <dt>Speech therapists</dt>
              <dd>Clinical input on the exercise, thresholds and who could safely take part.</dd>
            </div>
          </dl>
        </Container>
      </section>

      {/* 05 */}
      <section>
        <Container>
          <h2>How I studied it</h2>
          <dl className="ctar-stats">
            <div><dt>Participants</dt><dd>30</dd></div>
            <div><dt>Age</dt><dd>50+</dd></div>
            <div><dt>Questionnaire</dt><dd>27 items</dd></div>
            <div><dt>Therapists interviewed</dt><dd>4</dd></div>
          </dl>
          <h3 className="ctar-h3">Process</h3>
          <ol className="cs-flow cs-flow-steps" aria-label="Research process">
            {steps.map((st) => (
              <li key={st.n}>
                <span aria-hidden="true">{st.n}</span>
                <strong>{st.title}</strong>
                {st.body}
              </li>
            ))}
          </ol>
          <p className="ctar-p">
            I recruited participants myself through neighborhood community centers. The questionnaire measured how the
            session felt and how much they intended to keep using the system; the interviews asked why. I analyzed the
            questionnaire with PLS-SEM, which tests several relationships at once, then read the interviews against the
            model to see where the numbers and the explanations agreed and where they didn&apos;t.
          </p>
          <details className="ctar-details">
            <summary>Why PLS-SEM, and how far 30 participants goes</summary>
            <p>
              PLS-SEM copes with small samples better than covariance-based SEM and suits exploratory models, which this
              was. It still has limits. A common rule of thumb asks for ten participants per arrow pointing into the most
              crowded construct. Six arrows point into flow here, which suggests about 60 participants, twice what I had.
            </p>
            <p>
              So I treat the coefficients as exploratory. They show which relationships were strongest in this sample, not
              effect sizes I&apos;d expect to repeat in a larger one.
            </p>
          </details>
          <details className="ctar-details">
            <summary>Who could take part</summary>
            <p>
              Adults aged 50 and over with no diagnosed swallowing difficulty and no history of head or neck injury or
              surgery, following the speech therapists&apos; guidance. I screened everyone with the EAT-10, a standard
              10-item questionnaire for swallowing-difficulty risk, and excluded scores of 3 or above.
            </p>
            <p>The questionnaire used 5-point Likert items and was given right after each person used the system.</p>
          </details>
        </Container>
      </section>

      {/* 06 */}
      <section>
        <Container>
          <h2>What the model showed</h2>
          <figure className="ctar-figure">
            <div className="ctar-model">
              <ul className="ctar-model-in" aria-label="Six predictors of flow experience">
                {predictors.map((p) => (
                  <li key={p.name} className={p.strong ? "strong" : undefined}>
                    <span>{p.name}</span>
                    <em>{p.note}</em>
                  </li>
                ))}
              </ul>
              <ol className="ctar-model-chain" aria-label="Path from flow to intention">
                <li>Flow experience</li>
                <li>Attitude toward the system</li>
                <li>Intention to keep using it</li>
              </ol>
            </div>
            <figcaption>
              Simplified from my SmartPLS model. Six experiences predict flow; flow predicts attitude; attitude predicts
              intention. The only coefficient shown is the one I report; the other five paths into flow were weaker.
            </figcaption>
          </figure>
          <p className="ctar-p">
            Of the six experiences I expected to create flow, intrinsic motivation, enjoying the training for its own sake,
            was by far the strongest (path coefficient 0.788). Clear goals had a negative relationship with flow. My reading,
            which this data can&apos;t confirm, is that explicit training targets made the session feel more like a clinical
            task. Further along the model, flow predicted attitude toward the system, and attitude predicted intention to
            keep using it.
          </p>
          <p className="ctar-p">
            Two things the model doesn&apos;t show. Intention was what people said right after one session, so it isn&apos;t
            evidence that anyone kept training. And with healthy participants and no follow-up, it says nothing about whether
            training improved anyone&apos;s swallowing.
          </p>
        </Container>
      </section>

      {/* 07 */}
      <section>
        <Container>
          <h2>What participants told me</h2>
          <p className="ctar-p">
            The model showed that motivation mattered. The interviews explained why someone who enjoyed the session might
            still not continue.
          </p>
          <div className="ctar-findings">
            {findings.map((f, i) => (
              <div key={f.title} className="ctar-finding">
                <h3>
                  <span aria-hidden="true">{i + 1}</span>
                  {f.title}
                </h3>
                {f.quote && <Quote>{f.quote}</Quote>}
                <dl className="ctar-finding-cols">
                  <div>
                    <dt>Evidence</dt>
                    <dd>{f.evidence}</dd>
                  </div>
                  <div>
                    <dt>What I think it means</dt>
                    <dd>{f.meaning}</dd>
                  </div>
                  <div>
                    <dt>Design implication</dt>
                    <dd>{f.implication}</dd>
                  </div>
                </dl>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 08 */}
      <section>
        <Container>
          <h2>How the research changed my thinking</h2>
          <ul className="cs-cards">
            {shifts.map((sh) => (
              <li key={sh.title}>
                <h3>{sh.title}</h3>
                <p>{sh.after}</p>
                <p className="cs-cards-foot"><span>I assumed</span>{sh.before}</p>
              </li>
            ))}
          </ul>
          <h3 className="ctar-h3">From evidence to design direction</h3>
          <p className="ctar-note">These are recommendations from the study. I haven&apos;t built or tested them.</p>
          <dl className="cs-rows cs-rows-ruled">
            {recommendations.map((r) => (
              <div key={r.title}>
                <dt>{r.title}</dt>
                <dd>
                  {r.rec}
                  <small>What I saw: {r.evidence}</small>
                </dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {/* 09 */}
      <section>
        <Container>
          <h2>Outcomes and recognition</h2>
          <div className="ctar-glance">
            <div>
              <h3>Paper</h3>
              <p>Co-authored conference paper, presented at IEEE-ICASI 2025 in Tokyo, April 2025.</p>
            </div>
            <div>
              <h3>Conference</h3>
              <p>Presented at the Journal of Design 2024 conference, Taiwan.</p>
            </div>
            <div>
              <h3>Lab project</h3>
              <p>The broader lab project received an &ldquo;Excellent&rdquo; rating in a government-funded research evaluation.</p>
            </div>
            <div>
              <h3>Deliverables</h3>
              <p>The working prototype, the measurement model and questionnaire, and design guidelines for future preventive training systems.</p>
            </div>
          </div>
          <p className="ctar-note ctar-glance-note">
            These are research outcomes. The study didn&apos;t measure adherence over time, clinical effect or product
            adoption.
          </p>
        </Container>
      </section>

      {/* 10 */}
      <section>
        <Container>
          <h2>Limitations and next steps</h2>
          <p className="cs-lead">
            Read these results as early signals from a small, healthy group, not as proof that the game keeps people
            training.
          </p>
          <h3 className="ctar-h3">Limitations</h3>
          <dl className="cs-rows cs-rows-ruled">
            <div>
              <dt>Who took part</dt>
              <dd>
                30 participants is below what a model this size calls for, so the coefficients are exploratory. Everyone
                screened negative for swallowing difficulty, so the findings don&apos;t extend to people with dysphagia.
                Recruiting through community centers may also have drawn people who were already active and social.
              </dd>
            </div>
            <div>
              <dt>What I measured</dt>
              <dd>Self-reported intention after one session, not behavior.</dd>
            </div>
            <div>
              <dt>Who shaped the design</dt>
              <dd>Therapists informed it, but no one with swallowing difficulty did.</dd>
            </div>
          </dl>
          <h3 className="ctar-h3 ctar-h3-apart">Next steps</h3>
          <ol className="cs-numlist">
            {nextSteps.map((n, i) => (
              <li key={n}>
                <span aria-hidden="true">{i + 1}</span>
                <div>{n}</div>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* 11 */}
      <section>
        <Container>
          <h2>Reflection</h2>
          <p className="ctar-p">
            The most useful moment in this project came when the interviews raised something the model had never
            measured. The model said motivation mattered most. The interviews showed that motivation wasn&apos;t enough if
            training meant setting up a computer, a sensor and a game first. I had built a careful, theory-based system, and it still
            reflected what I thought people needed.
          </p>
          <p className="ctar-p">
            Now, when I plan a study, I ask early on what a person has to do before the product even starts, and who they
            would ask for help. When the claim is about continued use, I plan to measure behavior over time, not only
            intention after one session.
          </p>
        </Container>
      </section>

      <section>
        <Container>
          <nav className="ctar-endnav" aria-label="More case studies">
            <NextProject current="/work/ctar-training" />
          </nav>
        </Container>
      </section>
    </article>
  );
}
