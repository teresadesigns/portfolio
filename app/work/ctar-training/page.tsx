import { CaseStudyHeader } from "@/components/case-study-header";
import { Container } from "@/components/container";
import { Finding, type FindingData } from "@/components/figures";
import { NextProject } from "@/components/next-project";
import { CaseStudyJsonLd, pageMetadata } from "@/lib/seo";
import { FlowModel } from "./flow-model";

const path = "/work/ctar-training";
const title = "The Adoption Gap: Why Older Adults Don’t Keep Training";
const description =
  "My master’s thesis on swallowing exercise for older adults. I designed a training game, tested it with 30 adults aged 50 and over, and asked what would make them keep training.";

export const metadata = pageMetadata({ path, title, description, ownImage: true, type: "article" });

// Every fact below comes from Teresa’s thesis write-ups (the June 2026 draft,
// the earlier project-4 page and her résumé). Numbers not in those sources are
// deliberately left out: see the verification list in the handoff notes.

const guesses = [
  { guess: "If people are more focused in the game, they will want to keep training.", result: "The model supported this, but only for what people said right after one session. The interviews showed me it is more complicated." },
  { guess: "Confidence with the device will be very important.", result: "The study did not support this." },
  { guess: "If the game is fun, people will keep using it.", result: "The study did not support this." },
];

const flow = [
  { title: "Chin tuck", body: "The person pushes the chin down on the device." },
  { title: "Sensor", body: "It measures how far the chin moves." },
  { title: "Arduino", body: "It changes the numbers into a few levels for the game." },
  { title: "Game", body: "The character moves right away, so people see what they did." },
];

const people = [
  { title: "Me", body: "I wrote the research question and chose the theories. I set the training levels from papers and therapist interviews. I designed how the game gives feedback, how it gets harder and how long a session is. I also wrote the questionnaire, found the participants, ran the sessions and interviews, and did the analysis." },
  { title: "Engineers", body: "A mechanical engineering professor and two student engineers chose the sensor and built the device from my requirements. We calibrated the sensor together." },
  { title: "Game studio", body: "They built the game from my design, and we improved it together." },
  { title: "Speech therapists", body: "They gave advice about the exercise, the training levels and who could join safely." },
];

const method = [
  { title: "Before", body: "I read about Flow Theory, the PAT model and games in rehabilitation. I asked four speech therapists about the exercise, safe levels and who could join." },
  { title: "Who joined", body: "I found 30 adults at neighborhood community centers. They had no diagnosed swallowing problem and no injury or surgery on the head or neck. I also used the EAT-10, a standard questionnaire about swallowing risk, and people with a score of 3 or more could not join." },
  { title: "The session", body: "Each person used the system once. Right after, they answered 27 questions on a scale from 1 to 5, about how it felt and if they want to keep using it. Then I interviewed them to ask why." },
  { title: "Analysis", body: "I used PLS-SEM in SmartPLS, because it can test many relationships at the same time and works better with small samples than covariance-based SEM. Then I compared the results with the interviews." },
];

const findings: FindingData[] = [
  {
    title: "People liked the game, but they would wait until they need it",
    text: "People said the game was fun. But they said they would use it later, when they really need it. If people don’t feel they need the exercise, a fun game may not be enough.",
    fix: "Give people a reason to start before they have symptoms.",
  },
  {
    title: "The setup was hard",
    quote: "I might need a tech person or my kids to help me.",
    text: "People had to set up the computer, the device and the game before they could train. Some people enjoyed the session but still said this was a problem. One person wanted a simple device to use while watching TV. Another person wanted content they like, such as classical music.",
    fix: "Make the setup shorter, and let people train while they do other things.",
  },
  {
    title: "People with healthy habits were the most interested",
    quote: "I’ve been massaging my chin muscles before eating nowadays. Where can I get this system?",
    text: "The people who already took care of their health were more interested than others. I think their interest came from their habits more than from the game.",
    fix: "Connect the training to health habits people already have.",
  },
  {
    title: "People would start if a doctor or therapist told them to",
    text: "I asked if they would use the system. A common answer was yes, if a doctor or therapist recommended it. For them, starting this training is a health decision.",
    fix: "Try letting a doctor or therapist introduce the system.",
  },
];

const changes = [
  { title: "Motivation mattered more than confidence", body: "Enjoying the training had a much stronger link to flow." },
  { title: "I also need to design the setup", body: "It matters who recommends the system, who sets it up and when people use it." },
  { title: "Softer goals", body: "Clear goals had a negative link to flow, so I would test softer ways to show them. I have not built or tested this." },
  { title: "More choice", body: "I would let people choose what they see and hear while they train. I have not built or tested this." },
];

const limits = [
  { title: "Who took part", body: "30 people is small for this kind of model. One common rule says I would need about 60. Nobody had a high risk of swallowing problems, so I cannot say the same for people with dysphagia. I also found people at community centers, so maybe they were already more active and social." },
  { title: "What I measured", body: "I only measured what people said after one session. I did not see what they do at home." },
  { title: "Who shaped the design", body: "I talked with therapists, but I did not talk with people who have swallowing problems." },
];

const nextSteps = [
  "Let people use the system at home for several weeks. The system already records usage, so I can compare it with what people said.",
  "Include people with early swallowing difficulty.",
  "Test the system with a doctor or therapist who introduces it.",
  "Measure if people keep training over time, before I say anything about health benefits.",
];

const outcomes = [
  { title: "Paper", body: "I co-authored a paper, and it was presented at IEEE-ICASI 2025 in Tokyo in April 2025." },
  { title: "Conference", body: "It was also presented at the Journal of Design 2024 conference in Taiwan." },
  { title: "Lab project", body: "Our lab’s bigger project got an “Excellent” rating in a government-funded research evaluation." },
  { title: "What I made", body: "A working prototype, a questionnaire with its model, and design guidelines for future training systems." },
];

function Rows({ rows }: { rows: { title: string; body: string }[] }) {
  return (
    <dl className="cs-rows">
      {rows.map((r) => <div key={r.title}><dt>{r.title}</dt><dd>{r.body}</dd></div>)}
    </dl>
  );
}

export default function CTARCaseStudy() {
  return (
    <article className="case-study" data-tone="blue">
      <CaseStudyJsonLd
        path={path}
        title={title}
        description={description}
        image="/work/ctar/cover.jpg"
        about={["Dysphagia", "Chin Tuck Against Resistance", "Healthy aging", "Biofeedback games", "Technology adoption"]}
      />
      <CaseStudyHeader
        href={path}
        title={title}
        lede="I designed a game that trains the muscles people swallow with. Then I tested it with 30 adults aged 50 and over, and asked what would make them keep training before they have any symptoms."
        numbers={[
          { n: "30", text: "adults aged 50 and over tried it" },
          { n: "4", text: "speech therapists gave advice" },
          { n: "27", text: "questions, and an interview with each person" },
          { n: "1", text: "paper presented at IEEE-ICASI 2025 in Tokyo" },
        ]}
        facts={[
          ["My role", "Lead researcher. I also designed the interaction."],
          ["Team", "A mechanical engineering professor, two student engineers, a game design studio and speech therapists"],
          ["When", "Sep 2022 – Jun 2024, master’s thesis, Tatung University"],
          ["Methods", "Therapist interviews, prototype sessions, questionnaire, interviews, PLS-SEM"],
        ]}
      />

      <section>
        <Container>
          <h2>In short</h2>
          <div className="glance">
            <div>
              <h3>The problem</h3>
              <p>Swallowing exercises can help older adults, but people often stop because they don’t feel sick yet.</p>
            </div>
            <div>
              <h3>What I did</h3>
              <p>I designed a game that people control with their chin. I tested it with 30 adults, and I used a questionnaire and interviews.</p>
            </div>
            <div>
              <h3>What I found</h3>
              <p>People who enjoyed the training were more focused in the game. But some people liked it and still would not use it until they need it. The setup, their habits and a doctor’s advice were also important.</p>
            </div>
            <div>
              <h3>What changed</h3>
              <p>Before, I thought a better game was the answer. Now I also think about the setup, people’s daily life and their doctor.</p>
            </div>
          </div>
        </Container>
      </section>

      <section>
        <Container>
          <h2>Why exercise before you feel sick?</h2>
          <p className="cs-lead">When people notice symptoms, the muscles are often already weak. So it is better to exercise before that.</p>
          <p>
            Dysphagia means difficulty swallowing. It is more common when people get older, and it affects what they eat, their health and their independence. One exercise for it is <strong>Chin Tuck Against Resistance (CTAR)</strong>. You push your chin down to your chest, and something soft pushes back, like a rubber ball or a small device.
          </p>
          <p>
            The exercise is simple, but it is hard to do it often when you feel healthy. So my research question was, what would make an older adult want to keep doing an exercise that does not feel necessary yet?
          </p>
          <h3>I had three guesses, and two were wrong</h3>
          <dl className="cs-rows cs-guess">
            {guesses.map((g) => <div key={g.guess}><dt>{g.guess}</dt><dd>{g.result}</dd></div>)}
          </dl>
        </Container>
      </section>

      <section>
        <Container>
          <h2>A game you play with your chin</h2>
          <p className="cs-lead">Every time people tuck their chin, the game character moves.</p>
          <p>
            I made this system for research. It is not a finished product. The device is a Neckline Slimmer that we changed. It is a cheap product, and speech therapists already use it for CTAR.
          </p>
          <p>
            I used two theories to design it. <strong>Flow Theory</strong> is about being very focused on an activity. It says people need clear goals, quick feedback and the right level of difficulty. So the game answers every chin tuck right away, and it gets harder slowly. The <strong>Person-Artifact-Task (PAT) model</strong> looks at the person, the device and the task together, so I also asked about people’s motivation and confidence.
          </p>
          <h3>How it works</h3>
          <Rows rows={flow} />
          <h3>Who did what</h3>
          <Rows rows={people} />
        </Container>
      </section>

      <section>
        <Container>
          <h2>30 people, one session each</h2>
          <p className="cs-lead">The questionnaire told me what mattered, and the interviews told me why.</p>
          <Rows rows={method} />
        </Container>
      </section>

      <section>
        <Container>
          <h2>Enjoying the training mattered most</h2>
          <p className="cs-lead">Enjoying the training itself had the strongest link to being focused in the game.</p>
          <div className="wide"><FlowModel /></div>
          <p>
            I tested six experiences that could create flow. Intrinsic motivation was the strongest one, with a path coefficient of 0.788. It means people enjoy the training itself. Clear goals had a negative link to flow. Maybe the training goals made the game feel like a medical task, but my data cannot prove this. In the model, flow was linked to a better attitude, and a better attitude was linked to wanting to keep using the system.
          </p>
          <p>
            I am careful with these numbers. They show which links were strong in this group. With more people, the numbers could change.
          </p>
        </Container>
      </section>

      <section>
        <Container>
          <h2>They liked it, but they would wait</h2>
          <blockquote className="loud wide">
            <p>&ldquo;I can see myself using it, but I’ll only use it when I really need it.&rdquo;</p>
            <p>One of the 30 people who tried it</p>
          </blockquote>
          <div className="wide finds finds-plain">
            {findings.map((f) => <Finding key={f.title} {...f} fixLabel="What I would do." />)}
          </div>
        </Container>
      </section>

      <section>
        <Container>
          <h2>A better game was not the answer</h2>
          <p className="cs-lead">The game helps when people are using it. To come back, they also need a reason to start, an easy setup and time in their day.</p>
          <Rows rows={changes} />
          <p>
            The model said motivation was the most important. But in the interviews, people talked about the computer, the sensor and the game they had to set up first. I did not have this in my model. I used theory and planned the study carefully, but the design was still based on what I thought people need.
          </p>
          <p>
            Now when I plan a study, I ask what people have to do before they can use the product, and who can help them. If I want to know whether people keep using something, I will plan to watch it over time.
          </p>
        </Container>
      </section>

      <section>
        <Container>
          <h2>What 30 people can’t tell us</h2>
          <p className="cs-lead">This was a small study with healthy people. The results are an early sign, and I need more research to be sure.</p>
          <Rows rows={limits} />
          <h3>Next steps</h3>
          <ol className="cs-numlist">
            {nextSteps.map((n, i) => (
              <li key={n}><span aria-hidden="true">{i + 1}</span><div>{n}</div></li>
            ))}
          </ol>
        </Container>
      </section>

      <section>
        <Container>
          <h2>From thesis to a conference in Tokyo</h2>
          <Rows rows={outcomes} />
        </Container>
      </section>

      <NextProject current={path} />
    </article>
  );
}
