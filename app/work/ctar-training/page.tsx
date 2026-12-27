import { CaseStudy, studyMetadata } from "@/components/case-study";
import { InShort, Quote, Rows, Section, Steps } from "@/components/parts";
import { Finding, type FindingData } from "@/components/figures";
import { FlowModel } from "./flow-model";

const href = "/work/ctar-training";

export const metadata = studyMetadata(href);

// Every fact here comes from Teresa’s thesis write-ups and résumé. Numbers that are not in them are left out on purpose.

const guesses = [
  { title: "If people are more focused in the game, they will want to keep training.", body: "The model supported this, but only for what people said right after one session." },
  { title: "Confidence with the device will be very important.", body: "The study did not support this. Confidence had a weaker link to flow than enjoying the training." },
  { title: "If the game is fun, people will keep using it.", body: "The interviews did not support this. In the model, enjoying the training was linked to focus, focus to liking the system, and liking it to wanting to continue. But in the interviews, some people said the game was fun and still wanted to wait until they really need it." },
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
  { title: "Before", body: "I read about the two theories and games in rehabilitation, and I interviewed four speech therapists." },
  { title: "Who joined", body: "The training is for people who do not have symptoms yet. So I found 30 adults aged 50 and over at neighborhood community centers who had no diagnosed swallowing problem and no injury or surgery on the head or neck. I also used the EAT-10, a standard questionnaire about swallowing risk, and people with a score of 3 or more could not join." },
  { title: "The session", body: "Each person used the system once. Right after, they answered 27 questions on a scale from 1 to 5, about how it felt and if they wanted to keep using it. Then I interviewed them to ask why." },
  { title: "Analysis", body: "I used a statistics method called PLS‑SEM, in SmartPLS. It can test many links at the same time, and it works better with small samples than covariance-based SEM. Then I compared the results with the interviews." },
];

const findings: FindingData[] = [
  {
    title: "A fun game may not be enough",
    text: "People said the game was fun, but some of them still wanted to wait. If people don’t feel they need the exercise, they may not start.",
    fix: "give people a reason to start before they have symptoms.",
  },
  {
    title: "The setup was a problem for some people",
    quote: "I might need a tech person or my kids to help me.",
    text: "Before training, someone has to set up the computer, the device and the game. Some people enjoyed the session but still said this was a problem. One person wanted a simple device to use while watching TV. Another person wanted content they like, such as classical music.",
    fix: "make the setup shorter, and let people train while they do other things.",
  },
  {
    title: "People with healthy habits were the most interested",
    quote: "I’ve been massaging my chin muscles before eating nowadays. Where can I get this system?",
    text: "The people who already took care of their health were more interested than others. I think their interest came from their habits more than from the game.",
    fix: "connect the training to health habits people already have.",
  },
  {
    title: "A doctor or therapist could help people start",
    text: "I asked if they would use the system. A common answer was yes, if a doctor or therapist recommended it. For them, starting this training is a health decision.",
    fix: "try letting a doctor or therapist introduce the system.",
  },
];

const limits = [
  { title: "How many people", body: "30 people is small for this kind of model. One common rule says I would need about 60." },
  { title: "Who took part", body: "Nobody had a high risk of swallowing problems, so I do not know if people with dysphagia would say the same. I also found people at community centers, so maybe they were already more active and social." },
  { title: "What I measured", body: "I only measured what people said after one session. I did not see what they do at home, and I did not measure if the training helps people swallow." },
  { title: "Who shaped the design", body: "I talked with therapists, but I did not talk with people who have swallowing problems." },
];

const nextSteps = [
  "Let people use the system at home for several weeks and see if they keep training. The system already records usage, so I can compare it with what they said.",
  "Include people with early swallowing difficulty.",
  "See if it helps when a doctor or therapist introduces the system.",
  "Test softer ways to show the goals, and let people choose what they see and hear.",
];

const outcomes = [
  { title: "Paper", body: "I co-authored a paper, and it was presented at IEEE-ICASI 2025 in Tokyo in April 2025." },
  { title: "Conference", body: "This work was also presented at the Journal of Design 2024 conference in Taiwan." },
  { title: "Lab project", body: "Our lab’s bigger project got an “Excellent” rating in a government-funded research evaluation." },
  { title: "What I made", body: "A working prototype, a questionnaire with its model, and design guidelines for future training systems." },
];

export default function CTARCaseStudy() {
  return (
    <CaseStudy
      href={href}
      credit="Stock photo"
      lede="I designed a game that trains the muscles people swallow with. Then I tested it with 30 adults aged 50 and over, and asked what would make them keep training before they have any symptoms."
      numbers={[
        { n: "30", text: "adults aged 50 and over tried it" },
        { n: "4", text: "speech therapists I interviewed" },
        { n: "27", text: "questions, and an interview with each person" },
        { n: "1", text: "paper presented at IEEE‑ICASI 2025 in Tokyo" },
      ]}
      facts={[
        ["My role", "Lead researcher. I also designed the interaction."],
        ["Team", "A mechanical engineering professor, two student engineers, a game design studio and speech therapists"],
        ["When", "Sep 2022 – Jun 2024, master’s thesis, Tatung University"],
        ["Methods", "Therapist interviews, prototype sessions, questionnaire, interviews, PLS‑SEM"],
      ]}
    >

      <InShort
        items={[
          { title: "The problem", body: "Swallowing exercises can help older adults, but it is hard to keep doing them when you don’t feel sick yet." },
          { title: "What I did", body: "I designed a game that people control with their chin. Then 30 adults used it once, answered 27 questions and did an interview with me." },
          { title: "What I found", body: "People who enjoyed the training were more focused in the game. But some people liked it and still would not use it until they needed it. The setup, their habits and a doctor’s advice were also important." },
          { title: "What changed", body: "Before, I thought a better game was the answer. Now I also think about the setup, people’s daily life and their doctor." },
        ]}
      />

      <Section title="Why exercise before you feel sick?" short="Why start early">
        <p className="cs-lead">When people notice symptoms, the muscles are often already weak. So I looked at how to help people start before that.</p>
        <p>
          Dysphagia means difficulty swallowing. It is more common when people get older, and it affects what they eat, their health and their independence. One exercise for it is <strong>Chin Tuck Against Resistance (CTAR)</strong>. You push your chin down to your chest, against something that pushes back, like a rubber ball or a small device.
        </p>
        <p>
          The exercise is simple, but it is hard to do it often when you feel healthy.
        </p>
        <h3>My research question</h3>
        <p className="cs-lead">What would make an older adult want to keep doing an exercise that does not feel necessary yet?</p>
      </Section>

      <Section title="A game you play with your chin" short="The game">
        <p className="cs-lead">Every time people tuck their chin, the game character moves.</p>
        <p>
          I made this system for research, so it is not a finished product. The device is a Neckline Slimmer that we changed. It is a cheap product, and speech therapists already use it for CTAR.
        </p>
        <p>
          I used two theories to design it. <strong>Flow Theory</strong> is about being very focused on an activity. It says people need clear goals, quick feedback and the right level of difficulty. So the game answers every chin tuck right away, and it gets harder slowly. The <strong>Person-Artifact-Task (PAT) model</strong> looks at the person, the device and the task together, so I also asked about people’s motivation and confidence.
        </p>
        <h3>How it works</h3>
        <ol className="cs-line">
          {flow.map((f) => <li key={f.title}><strong>{f.title}</strong>{f.body}</li>)}
        </ol>
        <h3>Who did what</h3>
        <Rows rows={people} />
      </Section>

      <Section title="One session, then an interview" short="The study">
        <p className="cs-lead">The questionnaire let me compare six things. The interviews showed me what was missing from my model.</p>
        <Rows rows={method} />
      </Section>

      <Section title="Enjoyment had the strongest link to focus" short="The model">
        <p className="cs-lead">I tested six things that could help people focus in the game. Enjoying the training was the strongest one.</p>
        <FlowModel />
        <p>
          In research, this focus is called flow, and enjoying the training itself is called intrinsic motivation. The strength of the link between them, called the path coefficient, was 0.788. A number near 0 means almost no link, and a number near 1 means a strong one. Clear goals had a negative link, so in this group clearer goals went with less focus. Maybe the training goals made the game feel like a medical task, but my data cannot prove this. Flow was linked to liking the system, and liking it was linked to wanting to keep using it.
        </p>
        <p>
          The model shows which links were strong in this group of 30. With more people, the numbers could change.
        </p>
      </Section>

      <Section title="They liked it, but some would wait" short="Why they wait">
        <Quote who="One of the 30 people who tried it" loud>I can see myself using it, but I’ll only use it when I really need it.</Quote>
        <div className="finds">
          {findings.map((f) => <Finding key={f.title} {...f} fixLabel="I would" />)}
        </div>
      </Section>

      <Section title="A better game was not the answer" short="What I learned">
        <p className="cs-lead">People enjoyed the game when they tried it. But first they need a reason to start, and the setup has to be easy.</p>
        <h3>I had three guesses, and the data supported one</h3>
        <Rows rows={guesses} even />
        <p>
          In the model, enjoying the training had the strongest link to focus. But in the interviews, people talked about the setup. My model had ease of use in it, but it did not have the setup. I used theory, but the design was still based on what I thought people needed.
        </p>
        <p>
          So I also need to design the setup. It matters who recommends the system, who sets it up and when people use it. Now when I plan a study, I ask what people have to do before they can use the product, and who can help them. If I want to know whether people keep using something, I will plan to watch it over time.
        </p>
      </Section>

      <Section title="What 30 people can’t tell us" short="Limits">
        <p className="cs-lead">This was a small study with healthy people. The results are an early sign, and I need more research to be sure.</p>
        <Rows rows={limits} />
        <h3>What I would do next</h3>
        <Steps steps={nextSteps} />
      </Section>

      <Section title="From thesis to a conference in Tokyo" short="Outcomes">
        <Rows rows={outcomes} />
      </Section>
    </CaseStudy>
  );
}
