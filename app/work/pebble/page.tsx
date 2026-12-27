import { Container } from "@/components/container";
import { NextProject } from "@/components/next-project";
import { CaseStudyHeader } from "@/components/case-study-header";
import { HapticPatterns } from "./haptic-patterns";
import { CaseStudyJsonLd, pageMetadata } from "@/lib/seo";

const path = "/work/pebble";
const title = "Pebble, a quiet way to ask for support";
const description =
  "An interaction design project for patients at a clinic. They can squeeze a small object to feel calmer, or to call the person who came with them.";
const demo = "https://claude.ai/artifact/KqA52z87WeXvnzywh7uk5E";

export const metadata = pageMetadata({ path, title, description, ownImage: true, type: "article" });

const stack: React.CSSProperties = {
  marginTop: "var(--spacing-block)",
  display: "flex",
  flexDirection: "column",
  gap: "var(--spacing-block)",
};

const observations = [
  { label: "Family", text: "Many patients came with someone, and they looked after each other while they waited." },
  { label: "Hands", text: "People leaned on the desk and rested their hands there while they asked for help." },
  { label: "Attention", text: "Most people sat quietly on their phones. They already had a lot on their minds." },
];

const rounds = [
  { label: "Learning the gestures", text: "They did every task with only the instruction card.", next: "The card can teach the gestures." },
  { label: "“Your companion is coming”", text: "They picked the rising pulses. The long, slow buzz felt annoying.", next: "I would use the rising pulses." },
  { label: "“Not yet” or “accepted”", text: "They could not tell what the two patterns meant.", next: "Each answer needs a clearer signal, like a light." },
  { label: "Soothing", text: "They liked the idea of using the modes together, but the breathing buzz felt flat.", next: "The buzz has to rise and fall like a real breath." },
];

const nextSteps = [
  { title: "Add a switch between soothing and calling", text: "It would be a small slider that people can feel with a finger, so they don’t mix up the two." },
  { title: "Show that a call is on its way", text: "Right now, the signal after a call is short and easy to miss. It should also work for people who are color blind." },
  { title: "Test it with patients and nurses", text: "I only tested with one person, so I can’t say yet if Pebble helps people feel calmer." },
];

function Figure({ src, alt, caption, maxWidth }: { src: string; alt: string; caption?: string; maxWidth?: string }) {
  return (
    <figure style={{ margin: 0, maxWidth }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} loading="lazy" style={{ width: "100%", height: "auto", display: "block", borderRadius: "4px" }} />
      {caption && <figcaption style={{ marginTop: "8px", color: "var(--foreground-muted)", fontSize: "13px" }}>{caption}</figcaption>}
    </figure>
  );
}

function DemoLink() {
  return (
    <a href={demo} target="_blank" rel="noopener noreferrer">
      Try the interactive prototype ↗
    </a>
  );
}

export default function PebbleCaseStudy() {
  return (
    <article className="case-study">
      <CaseStudyJsonLd
        path={path}
        title={title}
        description={description}
        image="/work/pebble/cover.jpg"
        about={["Interaction design", "Haptics", "Patient experience", "Healthcare"]}
      />
      <section>
        <Container>
          <CaseStudyHeader
            title={title}
            role="Interaction designer. I did the visit, the sketches, the prototype and the test."
            timeline="Autumn 2026 · Final project, HCDE 536 Interaction Design, UW"
            tags={["Interaction Design", "Healthcare", "Haptics", "Hapticlabs", "Prototyping"]}
            lede="A small object for patients at a clinic. They can squeeze it to feel calmer, or to call the person who came with them."
          />
          <p style={{ marginTop: "var(--spacing-element)" }}>
            <DemoLink />
          </p>
          <div style={{ marginTop: "var(--spacing-block)" }}>
            <Figure src="/work/pebble/cover.jpg" alt="A small tan pebble strapped into an open palm, with haptic, light, warmth and cooling levels shown below" caption="A rendering of Pebble, from the interactive prototype" />
          </div>
        </Container>
      </section>

      <section>
        <Container>
          <h2>At a glance</h2>
          <div className="ctar-glance">
            <div>
              <h3>The problem</h3>
              <p>Some patients feel nervous at a clinic, and it can be hard to ask for support out loud.</p>
            </div>
            <div>
              <h3>What I made</h3>
              <p>I designed the vibration patterns in Hapticlabs and built an interactive prototype with them. The warmth, cooling and light are simulated.</p>
            </div>
            <div>
              <h3>What I learned</h3>
              <p>One person tested the vibrations and learned the gestures from a card. In the critique, people said calling and soothing were easy to mix up.</p>
            </div>
          </div>
        </Container>
      </section>

      <section>
        <Container>
          <h2>What I saw at the hospital</h2>
          <p className="cs-lead">I spent time in the main lobby of UW Medical Center, and many patients did not come alone.</p>
          <dl className="cs-rows">
            {observations.map((o) => (
              <div key={o.label}><dt>{o.label}</dt><dd>{o.text}</dd></div>
            ))}
          </dl>
          <p className="ctar-p">
            I chose not to sit inside a clinic waiting room, because it felt too private to watch patients there. That made me think about how hard it can be to ask for support out loud.
          </p>
          <p className="ctar-p">
            So my idea changed. I started with helping older adults wait. I ended with helping any patient feel calm and reach the person they came with.
          </p>
        </Container>
      </section>

      <section>
        <Container>
          <h2>From ten ideas to one</h2>
          <div style={stack}>
            <p>
              I sketched 10 different ideas, from finding the way to waiting for a ride. My top three were all about soothing. Pebble puts two of them together, which are squeezing to feel calm and squeezing to call family.
            </p>
            <Figure src="/work/pebble/ideas.jpg" alt="Ten concept sketches in blue and yellow, with three ideas about soothing outlined in bold" caption="10 ideas. The top three have a bold outline." maxWidth="520px" />
            <p>
              Then I tried different shapes, like a donut, a cuff, a bracelet, a ring and a clip. I chose the pebble because it fits in the palm and it is easy to squeeze.
            </p>
            <Figure src="/work/pebble/forms.jpg" alt="Sketches of a pebble, a donut, a bracelet and a cuff" caption="Some of the shapes I tried" />
            <Figure src="/work/pebble/sketch.jpg" alt="Sketch of Pebble from the top, left and bottom, with a light in the indent and an elastic strap around the hand" caption="The shape I chose, about 7 × 5 × 2 cm, with a strap to hold it in the palm" />
          </div>
        </Container>
      </section>

      <section>
        <Container>
          <h2>How it works</h2>
          <p className="cs-lead">There is no screen and no sound for the patient. They squeeze it, and they feel the answer in their hand.</p>
          <dl className="cs-rows">
            <div><dt>Hold for 2 seconds</dt><dd>Turns soothing on or off. It starts with warmth.</dd></div>
            <div><dt>Squeeze twice</dt><dd>Changes the mode, from warmth to cooling to a breathing light.</dd></div>
            <div><dt>Hold for 5 seconds</dt><dd>Calls the companion the patient approved at check-in.</dd></div>
            <div><dt>During an exam</dt><dd>The call waits, and Pebble tells the patient &ldquo;not yet.&rdquo; It goes through when the exam is over.</dd></div>
          </dl>
          <div style={stack}>
            <Figure src="/work/pebble/storyboard.jpg" alt="Storyboard: check-in with a nurse, holding Pebble on the arm or in the hand, soothing, then a squeeze that calls the companion so they face the visit together" caption="An early storyboard, from check-in to facing the appointment together" />
            <p>
              You can see and hear the vibrations in the online prototype. The light, warmth and cooling are simulated. <DemoLink />
            </p>
          </div>
        </Container>
      </section>

      <section>
        <Container>
          <h2>Designing the vibrations</h2>
          <p className="cs-lead">I used Hapticlabs, a tool for making vibration patterns, to give each answer its own feeling.</p>
          <div style={stack}>
            <HapticPatterns />
            <p>
              I first designed the patterns on my phone. When I played them on the Hapticlabs kit, they felt different from what I wanted. Next time, I will tune them on the device I test with.
            </p>
          </div>
        </Container>
      </section>

      <section>
        <Container>
          <h2>Testing it in the hand</h2>
          <p className="cs-lead">A screen can’t show how a vibration feels, so I made a Pebble that someone could hold.</p>
          <div style={stack}>
            <Figure src="/work/pebble/prototype.jpg" alt="A hand squeezing a colorful knitted sock with a wire going to a small vibration kit, next to a laptop" caption="My first prototype, a knitted sock around a small vibration motor, connected to the Hapticlabs kit" />
            <p>
              I did a blind test with one person who knows me and the project. They held the sock while I played each vibration from Hapticlabs out of their sight, and I did not explain a pattern before they felt it. This version had no light or warmth.
            </p>
          </div>
          <dl className="cs-rows cs-rows-ruled">
            {rounds.map((r) => (
              <div key={r.label}><dt>{r.label}</dt><dd>{r.text}<small>{r.next}</small></dd></div>
            ))}
          </dl>
          <p className="ctar-p">
            They also told me that Pebble would feel unnecessary at urgent care, when you only want to see the doctor soon. So I now design it for regular clinic visits.
          </p>
        </Container>
      </section>

      <section>
        <Container>
          <h2>What the critique changed</h2>
          <p className="cs-lead">My classmates liked the soothing part. The calling part needed more work.</p>
          <dl className="cs-rows">
            <div><dt>Before</dt><dd>Every call went to a nurse first, and the nurse chose &ldquo;accept&rdquo; or &ldquo;not yet.&rdquo;</dd></div>
            <div><dt>What people said</dt><dd>This is a private moment. Patients may not trust Pebble if a nurse sees every call, and it gives nurses more work.</dd></div>
            <div><dt>Now</dt><dd>The patient approves their companion at check-in, and the call goes straight to them. It only waits during an exam.</dd></div>
          </dl>
          <p className="ctar-p">
            One problem is still open. Calling and soothing both start with a squeeze, so people worried they would call someone by mistake.
          </p>
        </Container>
      </section>

      <section>
        <Container>
          <h2>What I’d do next</h2>
          <ol className="cs-numlist">
            {nextSteps.map((n, i) => (
              <li key={n.title}>
                <span aria-hidden="true">{i + 1}</span>
                <div>
                  <strong>{n.title}</strong>
                  {n.text}
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section>
        <Container>
          <nav className="ctar-endnav" aria-label="More case studies">
            <NextProject current={path} />
          </nav>
        </Container>
      </section>
    </article>
  );
}
