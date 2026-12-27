import { CaseStudyHeader } from "@/components/case-study-header";
import { Container } from "@/components/container";
import { Bars, People } from "@/components/figures";
import { NextProject } from "@/components/next-project";
import { CaseStudyJsonLd, pageMetadata } from "@/lib/seo";
import { Overspent } from "./overspent";

const path = "/work/spendsense";
const title = "SpendSense, a budget you can recover from";
const description =
  "A budgeting app prototype for people early in their careers. We did 37 surveys and 9 interviews to learn what helps people after they overspend.";

export const metadata = pageMetadata({ path, title, description, ownImage: true, type: "article" });

const problems = [
  { title: "Guilt", body: "People feel they failed when they go over budget, and it is hard to start again." },
  { title: "Not flexible", body: "Real life changes, but the budget does not." },
  { title: "Manual work", body: "It takes time and energy to write down and calculate everything." },
  { title: "Cost", body: "The better products are not free." },
];

const decisions = [
  { title: "The order", body: "First the feeling, then the reason, then the money." },
  { title: "Why ask first", body: "People did not really know how much they were spending. Moving money helps this month. If people also think about why, maybe they can see their habit." },
  { title: "The tone", body: "I wanted it to say “it’s okay, life happens.” Our user already felt guilty, so I did not want to make them feel worse." },
  { title: "The problem", body: "This adds one more step, so people can skip it if they want." },
];

const others = [
  { title: "Choose a goal without doing math", body: "People choose up to three categories to watch, how strict they want it to be, and a goal, like buying less often or just tracking it.", why: "In the survey, 40% said they don’t have time or energy, and 40% said they don’t know where to start (n=20)." },
  { title: "Use Sense-i first, and add a friend if you want", body: "Sense-i is an AI helper. It is private and people can use it anytime. They can also invite someone they trust to be their money mentor.", why: "Some people don’t want to talk about money with others. The mentor idea came from a teammate who talks about money with her brother. A friend also sees private information, so we made it optional and tested it." },
  { title: "Mobile first (iOS, Apple HIG)", body: "People often spend money when they are outside, so we designed for the phone first." },
];

const heard = [
  { n: 3, text: "preferred AI as their support buddy, over friends and family" },
  { n: 2, text: "wanted more visuals when they look at their spending" },
  { n: 2, text: "were confused because some details were missing, so they could not decide" },
  { n: 2, text: "wanted categories, so it is faster to read" },
];

const changes = [
  { title: "The feeling", before: "feeling-before", after: "feeling-after", text: "The question is about overspending now, and there are 6 feelings to choose from. Before there were 9." },
  { title: "The reason", before: "reason-before", after: "reason-after", text: "People pick a reason now. Before they had to rate the purchase. They can also skip it." },
];

const app = [
  { title: "Goal setting", body: "People can set weekly and long-term goals and see what they achieved." },
  { title: "Visual tracking", body: "People can see the month, the daily spending and which categories are over budget." },
  { title: "Budget rebalance", body: "People can move money from another category and see what changed." },
  { title: "Sense-i", body: "An AI buddy with quick actions." },
];

/* eslint-disable @next/next/no-img-element */
function Figure({ src, alt, caption }: { src: string; alt: string; caption: string }) {
  return (
    <figure className="cs-figure">
      <img src={src} alt={alt} loading="lazy" />
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

function Rows({ rows }: { rows: { title: string; body: string; why?: string }[] }) {
  return (
    <dl className="cs-rows">
      {rows.map((r) => <div key={r.title}><dt>{r.title}</dt><dd>{r.body}{r.why && <small>{r.why}</small>}</dd></div>)}
    </dl>
  );
}

export default function SpendSenseCaseStudy() {
  return (
    <article className="case-study" data-tone="peach">
      <CaseStudyJsonLd
        path={path}
        title={title}
        description={description}
        image="/work/spendsense/hero.jpg"
        about={["Personal finance", "Behavior change", "User interviews", "Survey research", "Mobile app design"]}
      />
      <CaseStudyHeader
        href={path}
        title={title}
        lede="Many budgeting tools make people feel bad when they spend too much. SpendSense helps them change the budget and keep going."
        numbers={[
          { n: "37", text: "people answered our survey" },
          { n: "9", text: "interviews about money" },
          { n: "3", text: "people tested the design" },
          { n: "10", text: "weeks from research to prototype" },
        ]}
        facts={[
          ["My role", "UX Researcher. I was responsible for the synthesis and the Rebalance Budget flow."],
          ["Team", "Ashlesha Hadkar (PM and UX Designer), Michelle Tran (UX Researcher), Sifan Xue (Product and Visual Designer), and me"],
          ["Project", "10 weeks, UW HCDE"],
          ["Tools", "Figma, Qualtrics, Google Slides"],
        ]}
      />

      <section>
        <Container>
          <h2>In short</h2>
          <div className="glance">
            <div>
              <h3>The problem</h3>
              <p>People who just started working make a budget, spend too much, feel guilty and stop tracking. We wanted to help them after they overspend.</p>
            </div>
            <div>
              <h3>What we did</h3>
              <p>We did a survey with 37 people and interviews with 9 people. Then we tested the design with 3 people.</p>
            </div>
            <div>
              <h3>What we made</h3>
              <p>We made a mobile app prototype. When people spend too much in one category, it suggests where to move money from.</p>
            </div>
            <div>
              <h3>What I did</h3>
              <p>I designed the survey and the interview script, did one interview, put the findings together and ran one usability session. I also designed the whole Rebalance Budget flow.</p>
            </div>
          </div>
        </Container>
      </section>

      <section>
        <Container>
          <h2>Ask how people feel before fixing the budget</h2>
          <p className="cs-lead">When people go over budget, the app first asks, &ldquo;How do you feel about overspending?&rdquo; Then they finish this sentence, and after that they can change the budget. I designed this flow.</p>
          <div className="wide"><Overspent /></div>
          <Rows rows={decisions} />
        </Container>
      </section>

      <section>
        <Container>
          <h2>It is normal to overspend</h2>
          <p className="cs-lead">Maybe your family visits, so you eat out more and pay for them. Many tools show this as a failure.</p>
          <p>We focused on people with 0 to 3 years of work experience. They are managing their own money for the first time. We found four problems with budgeting tools.</p>
          <Rows rows={problems} />
        </Container>
      </section>

      <section>
        <Container>
          <h2>People make a budget, then stop checking it</h2>
          <p className="cs-lead">People did not really know how much they were spending.</p>
          <p>
            I designed the survey and the interview script. I did one of the 9 interviews and took notes for two more. Then I put all 37 surveys and 9 interviews into themes. 20 people answered the two survey questions below.
          </p>
          <Bars
            title="What makes long-term money goals hard"
            max={100}
            bars={[
              { label: "Impulse buying", value: 50, show: "50%" },
              { label: "Habits that are not consistent", value: 45, show: "45%" },
              { label: "I don’t know where to start", value: 40, show: "40%" },
              { label: "No time or energy", value: 40, show: "40%" },
              { label: "Tools are boring or complicated", value: 35, show: "35%" },
            ]}
          >
            Survey question 27, n=20. People could choose more than one.
          </Bars>
          <Bars
            title="What people want to get better at"
            max={100}
            bars={[
              { label: "Investing", value: 75, show: "75%", on: false },
              { label: "Major purchases", value: 60, show: "60%" },
              { label: "Budgeting", value: 45, show: "45%" },
              { label: "Saving", value: 40, show: "40%" },
            ]}
          >
            Survey question 26, n=20. Investing was the highest, but we did not include it because we wanted to focus on daily spending.
          </Bars>
          <Figure src="/work/spendsense/affinity-map.jpg" alt="Affinity map of survey and interview findings" caption="Our affinity map" />
          <h3>We chose the Planner Who Falls Off</h3>
          <p>
            They make a budget but forget to check it. They feel guilty after they overspend, and they need help to start again. We also looked at the Overwhelmed Starter, the Social Spender and the Goal-Driven Saver.
          </p>
          <h3>The question we designed for</h3>
          <p>How might we help people early in their careers understand their spending and save for their goals?</p>
          <p>We focused on spending habits, budgeting and setting goals. We sketched many ideas, like a money plant, a smart wallet and reminders. We chose to help people build small habits.</p>
        </Container>
      </section>

      <section>
        <Container>
          <h2>What 3 people told us</h2>
          <p className="cs-lead">All 3 preferred AI over a friend, and they wanted screens they can read faster.</p>
          <p>We did one round with 3 people early in their careers. First they used the support buddy flow, then they moved money from one category to another. I ran one of the sessions.</p>
          <div className="glance">
            {heard.map((h) => (
              <div key={h.text}>
                <People n={h.n} of={3} />
                <p><strong>{h.n} of 3</strong> {h.text}</p>
              </div>
            ))}
          </div>
          <blockquote className="quote">
            <p>&ldquo;It feels like doing homework. I wouldn’t want to go through this every time.&rdquo;</p>
            <p className="note">User 2, front-end engineer</p>
          </blockquote>
          <h3>What we changed in my flow</h3>
          <div className="wide pairs">
            {changes.map((c) => (
              <figure key={c.title}>
                <div className="pairs-two">
                  {(["before", "after"] as const).map((k) => (
                    <div key={k}>
                      <p>{k === "before" ? "Before" : "After"}</p>
                      <img src={`/work/spendsense/${c[k]}.webp`} width={600} height={1300} loading="lazy" alt={`${c.title}, ${k} the test`} />
                    </div>
                  ))}
                </div>
                <figcaption><strong>{c.title}.</strong> {c.text}</figcaption>
              </figure>
            ))}
          </div>
          <p>We also made the home page simpler, compared spending in a more visual way, and showed more clearly that people can change the numbers by hand.</p>
          <p className="note">We only tested with 3 people, so this is just an early sign.</p>
        </Container>
      </section>

      <section>
        <Container>
          <h2>The app we ended with</h2>
          <p className="cs-lead">People can see where the money went, move money, and start again.</p>
          <div className="wide"><Figure src="/work/spendsense/hero.jpg" alt="Four SpendSense app screens: goal setting, visual tracking, budget rebalance and the Sense-i assistant" caption="The four main parts of the prototype. The designers on our team made the visuals." /></div>
          <Rows rows={app} />
          <p>
            <a href="https://www.figma.com/make/pnGPe2xOxvLVFbHuznLGYX/Comprehensive-Budget-App?node-id=0-1" target="_blank" rel="noopener noreferrer">Try the Figma prototype</a>
          </p>
          <blockquote className="quote">
            <p>&ldquo;I like how these features are informing me what I can do better… I believe with these features, I will improve over time.&rdquo;</p>
            <p className="note">Usability test participant</p>
          </blockquote>
          <h3>Other choices we made</h3>
          <Rows rows={others} />
          <h3>What we gave the developers</h3>
          <p>Our team wrote a design spec for developers. It has the scope, the user flows, the interactions and the visual style. I did the Rebalance Budget flow in this spec.</p>
        </Container>
      </section>

      <section>
        <Container>
          <h2>What I want to bring to healthcare</h2>
          <p className="cs-lead">People also stop and start again with rehab, medication and exercise. What can we do for people the day after they stop?</p>
          <h3>How we would know if it works</h3>
          <p>We did not launch SpendSense, so these are ideas. The most important one is to look at people who go over budget and count how many are still tracking the next week, because it tests our main idea. We can also count how many people start the Rebalance flow and how many finish it.</p>
          <h3>Limits</h3>
          <p>We only had 10 weeks and 3 people to test with. Nobody on our team was a finance expert. We did not include financial education, like 401k and emergency funds. We also wanted to make the reflection more personal, like a map of your progress from the first day.</p>
          <h3>What I would do next</h3>
          <p>I want to talk to financial advisors. I also want to test if reflection really changes what people do over time.</p>
        </Container>
      </section>

      <NextProject current={path} />
    </article>
  );
}
