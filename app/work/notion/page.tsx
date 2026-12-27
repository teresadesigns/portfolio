import { Container } from "@/components/container";
import { NextProject } from "@/components/next-project";
import { CaseStudyHeader } from "@/components/case-study-header";
import { FeatureChart } from "./feature-chart";
import { CaseStudyJsonLd, pageMetadata } from "@/lib/seo";

const path = "/work/notion";
const title = "Why people stop exploring Notion";
const description =
  "A UX research project with a survey and three interviews. I used AI in almost every step, and I checked where it helped and where it was wrong.";

export const metadata = pageMetadata({ path, title, description, ownImage: true, type: "article" });

const workflow = [
  {
    label: "Finding papers",
    ai: "I asked Claude for four papers. It found two, told me it could not find more, and gave me keywords to search.",
    me: "I used Consensus, a search tool for papers, to look for more.",
  },
  {
    label: "Survey",
    ai: "Claude helped me draft the questions and check them.",
    me: "I still caught a leading question in one draft. I moved that topic to the interviews.",
  },
  {
    label: "Survey analysis",
    ai: "ChatGPT and Claude helped me think about which tests to use and how to read the results.",
    me: "I did my own analysis in JMP first, then compared it with a report that a classmate made from my data with only Claude.",
  },
  {
    label: "Interview guide",
    ai: "ChatGPT’s first version was very long and full of yes or no questions. My classmate got bored in the practice interview.",
    me: "I rewrote it with Claude over a few rounds, and prepared follow-up questions for different answers.",
  },
  {
    label: "Finding themes",
    ai: "It was faster than me and saw more patterns.",
    me: "I coded by hand first, so I could judge what it added. I also checked all of its quotes.",
  },
  {
    label: "Usability review",
    ai: "Claude reviewed five Notion screenshots with me, and we listed nine issues. In a class practice, my long prompt only matched 31% of the answer key.",
    me: "Next time I will do the first review by myself, because AI can’t hover or scroll on a screenshot.",
  },
];

const mistakes = [
  { title: "It miscounted", text: "My survey listed 12 features. The AI report said there were 9, so I could not trust it without checking." },
  { title: "It used tests that did not fit well", text: "It ran a long list of common tests. I chose fewer tests that fit my questions, my rating scales and my small sample." },
  { title: "It reported a problem that was not real", text: "It said some icons had no labels. The labels show up when you hover, but AI only saw a screenshot." },
  { title: "It sounded sure when it was vague", text: "When AI did the whole theme analysis alone, the writing was smooth but generic. It was hard to connect it to any design idea." },
];

const nextSteps = [
  { title: "Talk to more people", text: "Three interviews gave me good ideas, but they can’t show how common each one is." },
  { title: "Include more kinds of users", text: "Everyone in the survey was 18 to 34, and many were students. I want to hear from teams and older users." },
  { title: "Test one design idea", text: "Notion could show a feature at the moment a task needs it. I would test if that helps people more than a tour does." },
];

export default function NotionCaseStudy() {
  return (
    <article className="case-study" data-tone="lilac">
      <CaseStudyJsonLd
        path={path}
        title={title}
        description={description}
        image="/work/notion/themes.jpg"
        about={["UX research", "Survey design", "User interviews", "Thematic analysis", "AI in user research"]}
      />
      <CaseStudyHeader
        href={path}
        title={title}
        lede="Some people use Notion for years and never go past the basics. I wanted to know why. I also used AI in almost every step, to learn when I can trust it."
        numbers={[
          { n: "16", text: "people answered my survey" },
          { n: "3", text: "interviews about how they use it" },
          { n: "12", text: "features I asked about" },
          { n: "9", text: "features the AI report counted" },
        ]}
        facts={[
          ["My role", "UX researcher. I planned the study, wrote the survey, did the interviews and led the analysis."],
          ["When", "Apr – Jun 2026, individual project, HCDE 564 Human Centered Research and AI, UW"],
        ]}
      />

      <section>
        <Container>
          <h2>In short</h2>
          <div className="glance">
            <div>
              <h3>The question</h3>
              <p>Do people use more of Notion after they have had it for years? If not, what stops them?</p>
            </div>
            <div>
              <h3>What I found</h3>
              <p>In my survey, more years did not mean more features. In the interviews, people stopped when their setup felt good enough.</p>
            </div>
            <div>
              <h3>What I learned about AI</h3>
              <p>It helped me see more patterns, faster. But I could only judge its work because I did my own analysis first.</p>
            </div>
          </div>
        </Container>
      </section>

      <section>
        <Container>
          <h2>First I counted, then I asked why</h2>
          <p className="cs-lead">The survey showed me what people use. The interviews helped me understand why they stop.</p>
          <p>
            16 people answered my survey about 12 features, and I also reviewed 5 screens. Each interview was planned for 30 minutes on Zoom, with one person who keeps Notion simple, one who organizes it often, and one who used it a lot before and then stepped back.
          </p>
        </Container>
      </section>

      <section>
        <Container>
          <h2>More years did not mean more features</h2>
          <p className="cs-lead">More than half of the people had used Notion for about four years or longer, but only 2 of the 16 used relations and rollups.</p>
            <FeatureChart />
          <dl className="cs-rows">
            <div><dt>Years of use</dt><dd>I found no clear link between years of use and the number of features.<small>Spearman’s ρ = 0.11, p = 0.70</small></dd></div>
            <div><dt>Structure</dt><dd>People said an organized workspace is important. They rated how well their own workspace supports them lower.<small>4.56 and 3.81 out of 5, Wilcoxon p = 0.008</small></dd></div>
            <div><dt>Support</dt><dd>People who used more features also felt more supported by their workspace. I can’t say which one causes the other.<small>Spearman’s ρ = 0.54, p = 0.03</small></dd></div>
          </dl>
          <p>
            This is a small group, so I used these results to decide what to ask in the interviews. I don’t use them as proof.
          </p>
        </Container>
      </section>

      <section>
        <Container>
          <h2>People stop when it is good enough</h2>
          <p className="cs-lead">All three people knew there were more features. They just did not need them enough.</p>
          <dl className="cs-rows">
            <div><dt>Good enough</dt><dd>People stop exploring when their setup does what they need. For two of them, this was not frustration. It was simply enough.</dd></div>
            <div><dt>The cost of learning</dt><dd>People try a feature when a task needs it, not because they are curious. For one person, coming back after a long break felt like starting again.</dd></div>
            <div><dt>Too much to manage</dt><dd>One person built a big workspace and then could not find things in it. They went back to simpler tools, like sticky notes.</dd></div>
          </dl>
          <p>
            So I think a feature tour is not enough. Notion could show a feature when a task needs it, and help people clean up what they already built.
          </p>
        </Container>
      </section>

      <section>
        <Container>
          <h2>AI was faster, but I had to check it</h2>
          <p className="cs-lead">In this class, we used AI for the research and looked closely at how well it worked.</p>
          <dl className="cs-rows">
            {workflow.map((w) => (
              <div key={w.label}><dt>{w.label}</dt><dd>{w.ai}<small>{w.me}</small></dd></div>
            ))}
          </dl>
          <p>
            For the themes, I compared three versions, which were mine, AI alone, and both together. Mine missed some patterns. AI alone was generic. I liked the version we made together the most, and the interview findings on this page come from it.
          </p>
        </Container>
      </section>

      <section>
        <Container>
          <h2>Where AI was wrong</h2>
          <ol className="cs-numlist">
            {mistakes.map((m, i) => (
              <li key={m.title}>
                <span aria-hidden="true">{i + 1}</span>
                <div>
                  <strong>{m.title}</strong>
                  {m.text}
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section>
        <Container>
          <h2>Can AI replace the participants?</h2>
          <p className="cs-lead">I tried it. I had AI create three Notion users and write their interviews. Then I compared them with my three real people.</p>
          <dl className="cs-rows">
            <div><dt>What matched</dt><dd>Both groups pointed to the same two reasons, which are a setup that feels good enough, and learning a feature only when a task needs it.</dd></div>
            <div><dt>What was missing</dt><dd>All three AI users were very experienced. None of them was like my real participant who only takes simple notes.</dd></div>
            <div><dt>What felt wrong</dt><dd>They answered every question clearly. Real people misunderstand a question or go quiet, and that is how I find a bad question.</dd></div>
          </dl>
          <p>
            I would use AI users to get ideas. I would not use them as evidence.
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

      <NextProject current={path} />
    </article>
  );
}
