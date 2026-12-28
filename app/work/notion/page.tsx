import { CaseStudy, studyMetadata } from "@/components/case-study";
import { InShort, Rows, Section, Steps } from "@/components/parts";
import { FeatureChart } from "./feature-chart";

const href = "/work/notion";

export const metadata = studyMetadata(href);

const workflow = [
  {
    title: "Finding papers",
    ai: "I asked Claude for four papers. It found two, told me it could not find more, and gave me keywords to search.",
    me: "I used Consensus, a search tool for papers, to look for more.",
  },
  {
    title: "Survey",
    ai: "Claude helped me draft the questions and check them.",
    me: "I still caught a leading question in one draft. I moved that topic to the interviews.",
  },
  {
    title: "Survey analysis",
    ai: "ChatGPT and Claude helped me think about which tests to use and how to read the results.",
    me: "I did my own analysis in JMP first. A classmate also made a report from my data with only Claude, and I compared the two.",
  },
  {
    title: "Interview guide",
    ai: "ChatGPT’s first version was very long and full of yes or no questions. My classmate got bored in the practice interview.",
    me: "I rewrote it with Claude over a few rounds, and prepared follow-up questions for different answers.",
  },
  {
    title: "Finding themes",
    ai: "AI was faster than me and saw more patterns.",
    me: "I coded by hand first, so I could judge what it added. I also checked all of its quotes.",
  },
  {
    title: "Usability review",
    ai: "Claude reviewed five Notion screenshots with me, and we listed nine issues. In a class practice, I gave AI a long prompt, and its answer only matched 31% of the answer key.",
    me: "I checked the issues and found one that was not real. Next time I will do the first review by myself, because AI can’t hover or scroll on a screenshot.",
  },
];

const mistakes = [
  { title: "It miscounted", body: "My survey listed 12 features. The AI report said there were 9, so I could not trust it without checking." },
  { title: "It used tests that did not fit well", body: "It ran a long list of common tests. I chose fewer tests that fit my questions, my rating scales and my small sample." },
  { title: "It reported a problem that was not real", body: "It said some icons had no labels. The labels show up when you hover, but AI only saw a screenshot." },
  { title: "It sounded sure when it was vague", body: "When AI did the whole theme analysis alone, the writing was smooth but generic. It was hard to connect it to any design idea." },
];

const nextSteps = [
  { title: "Talk to more people", body: "Three interviews gave me good ideas, but they can’t show how common each one is." },
  { title: "Include more kinds of users", body: "Everyone in the survey was 18 to 34, and many were students. I want to hear from teams and older users." },
  { title: "Test one design idea", body: "Notion could show a feature at the moment a task needs it. I would test if that helps people more than a tour does." },
];

export default function NotionCaseStudy() {
  return (
    <CaseStudy
      href={href}
      lede="Some people use Notion, an app for notes and projects, for years and never go past the basics. I wanted to know why. I also used AI in almost every step, to learn when I can trust it."
      numbers={[
        { n: "16", text: "people answered my survey" },
        { n: "3", text: "interviews about how they use it" },
        { n: "12", text: "features I asked about" },
        { n: "9", text: "features the AI counted, and it was wrong" },
      ]}
      facts={[
        ["My role", "UX researcher. I planned the study, wrote the survey with help from Claude, and did the interviews and the analysis."],
        ["Project", "Individual project, HCDE 564 Human Centered Research and AI, UW"],
        ["When", "Apr 2026 – Jun 2026"],
        ["Tools", "Claude, ChatGPT, Consensus, JMP, Zoom"],
      ]}
    >

      <InShort
        items={[
          { title: "The question", body: "Do people use more of Notion after they have had it for years? If not, what stops them?" },
          { title: "What I found", body: "In my survey, more years did not mean more features. In the interviews, 2 of the 3 people stopped when their setup felt good enough." },
          { title: "What I learned about AI", body: "It helped me see more patterns, faster. But I could only judge its work because I did my own analysis first." },
        ]}
      />

      <Section title="First I counted, then I asked why" short="The study">
        <p className="cs-lead">The survey showed me what people use. The interviews helped me understand why they stop.</p>
        <p>
          I asked 16 people about 12 features, and I also reviewed 5 Notion screens. Then I did three interviews on Zoom. I planned 30 minutes for each one. One person keeps Notion simple. One organizes it often. One used it a lot before and then stepped back.
        </p>
      </Section>

      <Section title="More years did not mean more features" short="The survey">
        <p className="cs-lead">More than half of the people had used Notion for about four years or longer, but I found no clear link between years of use and the number of features.</p>
        <p className="note">Spearman’s ρ = 0.11, p = 0.70</p>
        <FeatureChart />
        <Rows
          rows={[
            { title: "Structure", body: "People said an organized workspace is important. They gave a lower score to how well their own workspace supports them.", note: "4.56 for importance and 3.81 for support, out of 5, Wilcoxon p = 0.008" },
            { title: "Support", body: "People who used more features also felt more supported by their workspace. I can’t say which one causes the other.", note: "Spearman’s ρ = 0.54, p = 0.03" },
          ]}
        />
        <p>
          This is a small group, so I used these results to decide what to ask in the interviews. I did not use them as proof.
        </p>
      </Section>

      <Section title="People stop when it is good enough" short="The interviews">
        <p className="cs-lead">All three people knew there were more features. For two of them, their setup was already enough.</p>
        <Rows
          rows={[
            { title: "Good enough", body: "They stopped exploring when their setup did what they needed. These two people were not frustrated." },
            { title: "The cost of learning", body: "People tried a feature when a task needed it. They did not try it because they were curious. For one person, coming back after a long break felt like starting again." },
            { title: "Too much to manage", body: "One person built a big workspace and then could not find things in it. They went back to simpler tools, like sticky notes." },
          ]}
        />
        <p>
          So I think a feature tour is not enough. Notion could show a feature when a task needs it, and help people clean up what they already built.
        </p>
      </Section>

      <Section title="AI was faster, but I had to check it" short="Working with AI">
        <p className="cs-lead">My own themes missed some patterns, and AI alone was generic. I liked the version we made together the most.</p>
        <div className="cs-two">
          <div className="cs-two-head" aria-hidden="true"><p>AI’s part</p><p>My part</p></div>
          {workflow.map((w) => (
            <div key={w.title}>
              <h3>{w.title}</h3>
              <p><span>AI’s part<i className="sr-only">. </i></span>{w.ai}</p>
              <p><span>My part<i className="sr-only">. </i></span>{w.me}</p>
            </div>
          ))}
        </div>
        <p>
          This class was about using AI for research and looking closely at how well it worked. The interview findings on this page come from the version we made together.
        </p>
      </Section>

      <Section title="Where AI was wrong" short="AI mistakes">
        <p className="cs-lead">I found these when I checked its work.</p>
        <Steps steps={mistakes} />
      </Section>

      <Section title="AI could not replace real participants" short="AI participants">
        <p className="cs-lead">I tried it. I had AI create three Notion users and write their interviews. Then I compared them with my three real people.</p>
        <Rows
          rows={[
            { title: "What matched", body: "Both groups gave the same two reasons. Their setup feels good enough, and they only learn a feature when a task needs it." },
            { title: "What was missing", body: "All three AI users were very experienced. None of them was like my real participant who only takes simple notes." },
            { title: "What felt wrong", body: "They answered every question clearly. Real people misunderstand a question or go quiet, and that is how I find a bad question." },
          ]}
        />
        <p>
          I would use AI users to get ideas. I would not use them as evidence.
        </p>
      </Section>

      <Section title="What I would do next" short="What’s next">
        <Steps steps={nextSteps} />
      </Section>
    </CaseStudy>
  );
}
