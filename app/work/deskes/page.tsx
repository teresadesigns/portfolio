import { CaseStudyHeader } from "@/components/case-study-header";
import { Container } from "@/components/container";
import { Finding, type FindingData } from "@/components/figures";
import { NextProject } from "@/components/next-project";
import { CaseStudyJsonLd, pageMetadata } from "@/lib/seo";
import { DidAndSaid, Points } from "./charts";

const path = "/work/deskes";
const title = "A mental wellness platform for young people in Kenya";
const description =
  "A usability study of a mental wellness platform for young people in Kenya. We used 9 remote sessions. The people in Kenya gave it higher scores than the people in Seattle, but none of them could make a post.";

export const metadata = pageMetadata({ path, title, description, ownImage: true, type: "article" });

const methods = [
  {
    label: "Three tasks",
    text: "People looked for content, made a post and used the AI Assistant. In the first two tasks, we asked them to think about their own life and interests, so we could see if the content felt right for them.",
  },
  {
    label: "Observation",
    text: "We checked 8 success points for each person, asked them to think aloud and took notes. I designed the observation protocol, so everyone wrote down the same things and we could compare the sessions.",
  },
  {
    label: "Ratings and interview",
    text: "People rated each task. At the end they answered the System Usability Scale (SUS) and did a short interview. We used SUS because the client already used it in their program.",
  },
  {
    label: "Analysis",
    text: "We compared the numbers by location and device. We also did thematic analysis in Atlas.ti, and two people coded each transcript.",
  },
  {
    label: "Who joined",
    text: "We found 6 people in Seattle from people we know. The client found 4 people in Kenya using screening criteria. We did not use the data from one person in Kenya, because there were technical problems and maybe a language problem.",
  },
  {
    label: "Known problems",
    text: "Before the test, we found 5 bugs on desktop and 4 bugs on mobile. We could not fix the most serious ones, because it could break the system. So they were still there in the test.",
  },
];

const findings: FindingData[] = [
  {
    title: "People did not know what the AI Assistant was for",
    count: { n: 5, of: 9, text: "thought it was for navigation or search" },
    quote: "I think it should help me navigate the platform, that’s all I’d need from an embedded AI assistant.",
    who: "P4, Seattle, mobile",
    text: "It was made to talk about mental wellness. On mobile it covered almost half of the home screen, so it was one of the first things people saw. Many people closed it or did not use it, and several said they would not come back to it.",
    fix: "Say what it is for in the first message and on the home page.",
    tag: "High severity",
  },
  {
    title: "People did not know who could see their posts",
    count: { n: 3, of: 6, text: "people in Seattle were confused by the privacy settings" },
    quote: "I think one thing I do wish, especially if I were in a more sensitive topic, is I wish there was an option to make an anonymous post.",
    who: "P3, Seattle, desktop",
    text: "The words “private,” “friends” and “logged in users” were not clear. 2 of 9 people asked for anonymous posts. If I don’t know who can read my post about mental health, I may not want to write it.",
    fix: "Explain each privacy setting in simple words, and let people post without their name.",
    tag: "High severity",
  },
  {
    title: "There were not enough safety rules",
    count: { n: 5, of: 6, text: "people in Seattle worried about privacy" },
    quote: "Since there’s nothing like that, it makes me a little bit more hesitant to post anything.",
    who: "P2, Seattle, desktop, about a warning before a post goes public",
    text: "Some people worried they would share too much by accident, or see something harmful. 2 of the 6 also worried about telling personal things to a chatbot.",
    fix: "Add rules for posting, and add a way to mark sensitive content.",
    tag: "High severity",
  },
  {
    title: "Posting was hard to find",
    count: { n: 0, of: 3, text: "people in Kenya made a post" },
    quote: "There’s no way I can post here.",
    who: "P6, Kenya, mobile",
    text: "All three stayed on the home page the whole time. The 6 people in Seattle could post, but 2 more people had a hard time finding where. We saw this on mobile and desktop, so I think it comes from how the site is organized. The platform needs people to share their stories.",
    fix: "Let people post from any page.",
    tag: "High severity",
  },
  {
    title: "The home page hid most of the content",
    count: { n: 5, of: 9, text: "did not find a story they could connect with, or found it hard" },
    quote: "It shows just a small set of blogs and it’s not necessary that something I resonate with is there, and I did not see an option for looking more.",
    who: "P5, Seattle, mobile",
    text: "2 people did not find anything. 3 more people found something, but it was hard. People feel supported when they find a story like their own.",
    fix: "Add a link to see all posts, and add a navigation bar at the bottom on mobile.",
    tag: "High severity",
  },
  {
    title: "Blogs, discussions, groups and pages looked the same",
    count: { n: 3, of: 9, text: "could not tell the difference" },
    quote: "I still am confused on the difference, and I think that would affect what do I share.",
    who: "P3, Seattle, desktop",
    text: "This was still true after they used the platform for a while. People did not know where to post, and they also did not know who would read it.",
    fix: "Use fewer features, and give each one an icon and a short description.",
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
    <article className="case-study" data-tone="yellow">
      <CaseStudyJsonLd
        path={path}
        title={title}
        description={description}
        image="/work/deskes/cover.jpg"
        about={["Usability testing", "Mental health", "Cross-cultural research", "AI assistants", "System Usability Scale"]}
      />
      <CaseStudyHeader
        href={path}
        title={title}
        lede="We tested it with people in Kenya and in Seattle. The people in Kenya gave it higher scores, but none of them could make a post."
        numbers={[
          { n: "9", text: "people in Kenya and Seattle" },
          { n: "0 of 3", text: "people in Kenya made a post" },
          { n: "88", text: "was the mean score they gave, out of 100" },
          { n: "20", text: "findings for the client" },
        ]}
        facts={[
          ["My role", "UX Researcher. I was responsible for the observation protocol, participant accounts and bug notes."],
          ["Team", "Four MS HCDE students. We shared the study design, sessions, analysis and report."],
          ["When", "Jan 2026 – Mar 2026, UW HCDE sponsored project"],
          ["Client", "Consulting in Health Informatics"],
        ]}
      />

      <section>
        <Container>
          <h2>In short</h2>
          <div className="glance">
            <div>
              <h3>The question</h3>
              <p>Do young people understand what the platform is for? Can they use it? Does the content feel helpful to them?</p>
            </div>
            <div>
              <h3>What we did</h3>
              <p>We ran 60-minute remote sessions with 10 people aged 18 to 24, and used the data from 9. Then we compared what they did with the scores they gave.</p>
            </div>
            <div>
              <h3>What we found</h3>
              <p>None of the 3 people in Kenya could make a post, but they gave the platform a mean SUS score of 88. The average for everyone was 78, so we could not see this problem from the average.</p>
            </div>
            <div>
              <h3>What happened next</h3>
              <p>We gave the client 20 findings and rated how serious each one was. They said they would use them in the next development cycle.</p>
            </div>
          </div>
        </Container>
      </section>

      <section>
        <Container>
          <h2>The people who got stuck gave higher scores</h2>
          <p className="cs-lead">One person could not finish the posting task and still rated it 5 out of 5 for ease.</p>
          <div className="wide"><DidAndSaid /></div>
          <Points />
          <p>
            So we compared every score with what we saw. Maybe people told us what they thought we wanted to hear. This can happen when researchers and participants come from different cultures. The two groups were also different in language, technical problems and how they were found. We only had 3 people in Kenya, so we could not say which reason is true. We also wrote this in the report.
          </p>
        </Container>
      </section>

      <section>
        <Container>
          <h2>Why it matters in Kenya</h2>
          <p className="cs-lead">There is stigma, and there are not enough services or trained people.</p>
          <p>
            It is hard for young people in Kenya to get mental health support. This platform, called Də&apos;skəs, tries to help with stories from other young people, community forums and an AI Assistant. It is part of a program called Imarisha Afya ya Akili (Enhancing Mental Wellness).
          </p>
          <p>
            The client was still building it, and they wanted to know if it works for people before they build more. We did not only want to know if people can finish a task. Someone may know how to post about their mental health but still not want to do it.
          </p>
        </Container>
      </section>

      <section>
        <Container>
          <h2>We watched people, then we asked them</h2>
          <p className="cs-lead">We looked at what people did and also asked what they think. We needed both to understand the problem.</p>
          <dl className="cs-rows">
            {methods.map((m) => (
              <div key={m.label}><dt>{m.label}</dt><dd>{m.text}</dd></div>
            ))}
          </dl>
        </Container>
      </section>

      <section>
        <Container>
          <h2>Six problems to fix first</h2>
          <p className="cs-lead">We gave the client 20 findings. These are the six key ones, rated by how serious they are so the client knows what to fix first.</p>
          <div className="wide finds">
            {findings.map((f) => <Finding key={f.title} {...f} fixLabel="We suggested." />)}
          </div>
          <figure className="cs-figure">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/work/deskes/key-findings-table.jpg"
              width={1055}
              height={1130}
              loading="lazy"
              alt="The key findings table from our report, with the theme, the finding, its severity and what to consider for each of the six findings"
            />
            <figcaption>The same six findings in the report we gave the client</figcaption>
          </figure>
        </Container>
      </section>

      <section>
        <Container>
          <h2>Is it an AI Assistant or a community?</h2>
          <p className="cs-lead">We also gave the client one big question to think about.</p>
          <p>
            People expected different things from an AI Assistant and from a community, and the design does not show which one is more important. I think many of the problems come from this.
          </p>
          <h3>Limits</h3>
          <p>
            The platform is for young people in Kenya, but only 3 of the 9 people were from Kenya. We can show where people got stuck, but we cannot say how common each problem is.
          </p>
          <h3>What I would do next</h3>
          <ol className="cs-numlist">
            {nextSteps.map((n, i) => (
              <li key={n}><span aria-hidden="true">{i + 1}</span><div>{n}</div></li>
            ))}
          </ol>
        </Container>
      </section>

      <section>
        <Container>
          <h2>The question that fooled us</h2>
          <p className="cs-lead">People felt sure what the AI Assistant was for, but they misunderstood it.</p>
          <p>
            We asked people if the purpose of the AI Assistant was clear, and the median score was 4 out of 5. But 5 of 9 people thought it was for navigation or search. I learned that this question did not tell us if people really understand.
          </p>
          <p>Next time, I will ask people to tell me what a feature does first, and then ask them to rate it.</p>
        </Container>
      </section>

      <NextProject current={path} />
    </article>
  );
}
