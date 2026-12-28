import { CaseStudy, studyMetadata } from "@/components/case-study";
import { Figure, InShort, Rows, Section, Steps } from "@/components/parts";
import { Finding, type FindingData } from "@/components/figures";
import { DidAndSaid, Points } from "./charts";

const href = "/work/deskes";

export const metadata = studyMetadata(href);

const methods = [
  {
    title: "Three tasks",
    body: "We asked people to look for content, make a post and use the AI Assistant. In the first two tasks, we asked them to think about their own life and interests, so we could see if the content felt right for them.",
  },
  {
    title: "Observation",
    body: "We asked people to think aloud, checked the 8 success points and took notes. I designed the observation protocol, so our team took notes in the same way and we could compare the sessions.",
  },
  {
    title: "Ratings and interview",
    body: "People rated each task. At the end they answered the System Usability Scale (SUS) and did a short interview. We used SUS because the client already used it in their program.",
  },
  {
    title: "Analysis",
    body: "We compared the numbers by location and device. We also did thematic analysis in Atlas.ti, and two people coded each transcript.",
  },
  {
    title: "Who joined",
    body: "We found 6 people in Seattle through people we know. The client found 4 people in Kenya using screening criteria. We did not use the data from one person in Kenya, because there were technical problems and maybe a language problem.",
  },
  {
    title: "Two countries",
    body: "The goal is that people all over the world use the platform one day, the way they use Instagram. Our team was in Seattle, so we thought it would be useful to test it in both places and compare.",
  },
  {
    title: "Known problems",
    body: "Before the test, we found 5 bugs on desktop and 4 bugs on mobile. We could not fix the most serious ones, because changing them could break the system. So they were still there in the test.",
  },
];

const findings: FindingData[] = [
  {
    title: "People did not know what the AI Assistant was for",
    count: { n: 5, of: 9, text: "thought the AI Assistant was for navigation or search" },
    quote: "I think it should help me navigate the platform, that’s all I’d need from an embedded AI assistant.",
    who: "P4, Seattle, mobile",
    text: "It was made to talk about mental wellness. On mobile it covered almost half of the home screen, so it was one of the first things people saw. Some people closed it or did not use it, and some said they would not come back to it.",
    fix: "saying what it is for in the first message and on the home page.",
    tag: "High severity",
  },
  {
    title: "People did not know who could see their posts",
    count: { n: 3, of: 6, text: "people in Seattle were confused by the privacy settings" },
    quote: "I think one thing I do wish, especially if I were in a more sensitive topic, is I wish there was an option to make an anonymous post.",
    who: "P3, Seattle, desktop",
    text: "The words “private,” “friends” and “logged in users” were not clear. 2 of 9 people asked for anonymous posts. Someone who does not know who can read their post about mental health may not want to write it.",
    fix: "explaining each privacy setting in simple words, and letting people post without their name.",
    tag: "High severity",
  },
  {
    title: "People worried about privacy and safety",
    count: { n: 5, of: 6, text: "people in Seattle worried about privacy" },
    quote: "Since there’s nothing like that, it makes me a little bit more hesitant to post anything.",
    who: "P2, Seattle, desktop, about having no warning before a post goes public",
    text: "Some people worried they would share too much by accident, or see something harmful. 2 of the 6 also worried about telling personal things to a chatbot.",
    fix: "adding rules for posting, and a way to mark sensitive content.",
    tag: "High severity",
  },
  {
    title: "Posting was hard to find",
    count: { n: 3, of: 3, text: "people in Kenya could not make a post" },
    quote: "There’s no way I can post here.",
    who: "P6, Kenya, mobile",
    text: "All three stayed on the home page for the whole task. The 6 people in Seattle could post, but 2 of them had a hard time finding where. We saw this on mobile and desktop, so I think it comes from how the site is organized. The platform needs people to share their stories.",
    fix: "letting people post from any page.",
    tag: "High severity",
  },
  {
    title: "The home page hid most of the content",
    count: { n: 5, of: 9, text: "did not find a story they could connect with, or had a hard time finding one" },
    quote: "It shows just a small set of blogs and it’s not necessary that something I resonate with is there, and I did not see an option for looking more.",
    who: "P5, Seattle, mobile",
    text: "2 people did not find anything. 3 more people found something, but it was hard. The platform tries to help with stories from other young people, so people need to find them.",
    fix: "adding a link to see all posts, and a navigation bar at the bottom on mobile.",
    tag: "High severity",
  },
  {
    title: "Blogs, discussions, groups and pages looked the same",
    count: { n: 3, of: 9, text: "could not tell the difference" },
    quote: "I still am confused on the difference, and I think that would affect what do I share.",
    who: "P3, Seattle, desktop",
    text: "This was still true after they used the platform for a while. People did not know where to post, and they also did not know who would read it.",
    fix: "using fewer features, and giving each one an icon and a short description.",
    tag: "Medium severity",
  },
];

const nextSteps = [
  "Test in person with people in Kenya, or have someone from Kenya help in the remote sessions.",
  "Do a card sort before we change the content features, to see how people group them.",
  "Find out what helps people feel safe to share, such as verified professionals or community rules.",
];

export default function KenyaCaseStudy() {
  return (
    <CaseStudy
      href={href}
      lede="We tested the platform with people in Kenya and in Seattle. The people in Kenya gave it higher scores, but none of them could make a post."
      numbers={[
        { n: "9", text: "people in Kenya and Seattle" },
        { n: "0 of 3", text: "people in Kenya made a post" },
        { n: "88.3", text: "mean usability score from the people in Kenya, out of 100" },
        { n: "20", text: "design considerations for the client" },
      ]}
      facts={[
        ["My role", "UX researcher. I was responsible for the observation protocol, participant accounts and bug notes."],
        ["Team", "Four MS HCDE students. We shared the study design, sessions, analysis and report."],
        ["When", "Jan 2026 – Mar 2026, UW HCDE sponsored project"],
        ["Client", "Consulting in Health Informatics"],
      ]}
    >

      <InShort
        items={[
          { title: "The question", body: "Do young people understand what the platform is for? Can they use it? Does the content feel helpful to them?" },
          { title: "What we did", body: "We ran 60-minute remote sessions with 10 people aged 18 to 24, and used the data from 9. I designed the observation protocol. Then we compared what people did with the scores they gave." },
          { title: "What we found", body: "None of the 3 people in Kenya could make a post, but they gave the platform a mean usability score (SUS) of 88.3 out of 100. The mean for everyone was 77.8, so we could not see this problem from that number." },
          { title: "What happened next", body: "We gave the client 20 design considerations and rated how serious each one was. They said they would use them in the next development cycle." },
        ]}
      />

      <Section title="The people who got stuck gave higher scores" short="The scores">
        <p className="cs-lead">None of the 3 people in Kenya could make a post, and all 6 people in Seattle could. But the people in Kenya gave higher scores.</p>
        <p>We also checked 8 success points for each person. The median was 5 in Kenya and 6&nbsp;in&nbsp;Seattle.</p>
        <DidAndSaid />
        <Points />
        <p>
          P6 could not finish the posting task and still rated it 5 out of 5 for ease. So we compared every score with what we saw. Maybe people told us what they thought we wanted to hear. This can happen when researchers and participants come from different cultures. The two groups were also different in language, technical problems and how they were found. We only had 3 people in Kenya, so we could not say which reason is true, and we wrote that in the report.
        </p>
      </Section>

      <Section title="Why it matters in Kenya" short="Why Kenya">
        <p className="cs-lead">It is hard for young people there to get mental health support. There is stigma, and there are not enough services or trained people.</p>
        <p>
          This platform, called Də&apos;skəs, tries to help with stories from other young people, community forums and an AI Assistant. It is part of a program called <span lang="sw">Imarisha Afya ya Akili</span> (Enhancing Mental Wellness).
        </p>
        <p>
          The client was still building it, and they wanted to know if it worked for people before they built more. We wanted to know if people can finish a task, and also if they would want to. Someone may know how to post about their mental health but still not want to do it.
        </p>
      </Section>

      <Section title="We watched people, then we asked them" short="The study">
        <p className="cs-lead">We did both in the same session, because either one alone could mislead us.</p>
        <Rows rows={methods} />
      </Section>

      <Section title="Six problems to fix first" short="Six problems">
        <p className="cs-lead">We gave the client 20 design considerations and rated each one on four levels of severity. These are the six key ones.</p>
        <div className="finds">
          {findings.map((f) => <Finding key={f.title} {...f} fixLabel="We suggested" />)}
        </div>
        <Figure
          src="/work/deskes/key-findings-table.webp"
          width={1041}
          height={1097}
          small
          alt="The key findings table from our report, with the theme, the finding, its severity and what to consider for each of the six findings"
          caption="The same six findings in the report we gave the client"
        />
      </Section>

      <Section title="Is it an AI Assistant or a community?" short="AI or community">
        <p className="cs-lead">We also gave the client one big question to think about.</p>
        <p>
          People expected different things from an AI Assistant and from a community, and the design does not show which one is more important. I think many of the problems come from this.
        </p>
      </Section>

      <Section title="Only 3 of the 9 people were in Kenya" short="Limits">
        <p className="cs-lead">The platform is for young people in Kenya, so this is the biggest limit of our study.</p>
        <p>
          We can show where people got stuck, but we cannot say how common each problem is. In the two privacy findings, the counts 3 of 6 and 5 of 6 are only from people in Seattle. Some bugs we already knew about were also still there in the test.
        </p>
        <h3>What I would do next</h3>
        <Steps steps={nextSteps} />
      </Section>

      <Section title="The question that fooled us" short="What I learned">
        <p className="cs-lead">People said the AI Assistant was clear, but more than half of them misunderstood it.</p>
        <p>
          We asked people if the purpose of the AI Assistant was clear, and the median score was 4 out of 5. But 5 of 9 people thought it was for navigation or search. I learned that this question did not tell us if people really understand.
        </p>
        <p>Next time, I will first ask people to tell me what a feature does. Then I will ask them to rate it.</p>
      </Section>
    </CaseStudy>
  );
}
