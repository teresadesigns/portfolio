import { CaseStudy, studyMetadata } from "@/components/case-study";
import { Figure, InShort, Quote, Rows, Section } from "@/components/parts";
import { Bars, People } from "@/components/figures";
import { Overspent } from "./overspent";

const href = "/work/spendsense";

export const metadata = studyMetadata(href);

const problems = [
  { title: "Guilt", body: "People feel they failed when they go over budget, and it is hard to start again." },
  { title: "Not flexible", body: "Real life changes, but the budget does not." },
  { title: "Manual work", body: "It takes time and energy to write down and calculate everything." },
  { title: "Cost", body: "The better products are not free." },
];

const decisions = [
  { title: "Why ask first", body: "Moving money helps this month. If people also think about why, maybe they can see their habit." },
  { title: "The tone", body: "I wanted it to say “it’s okay, life happens.” The person we designed for already felt guilty, so I did not want to make them feel worse." },
  { title: "The downside", body: "This adds more steps before people can change the budget. After the test, we let them skip the reason." },
];

const others = [
  { title: "Choose a goal without doing math", body: "People choose up to three categories to watch, how strict they want it to be, and a goal, like buying less often or just tracking it.", note: "In the survey, 40% said they don’t have time or energy, and 40% said they don’t know where to start (n=20)." },
  { title: "Use Sense-i first, and add a friend if you want", body: "Sense-i is private, and people can use it anytime. They can also invite someone they trust to be their support buddy.", note: "Some people don’t want to talk about money with others. The idea came from a teammate who talks about money with her brother. A friend also sees private information, so we made it optional and tested it." },
  { title: "Mobile first", body: "People often spend money when they are outside, so we designed for the phone first. We followed Apple’s design guidelines for iOS." },
];

const heard = [
  { n: 3, text: "preferred AI as their support buddy, over friends and family" },
  { n: 2, text: "wanted more visuals when they look at their spending" },
  { n: 2, text: "were confused because some details were missing, so they could not decide" },
  { n: 2, text: "wanted the content sorted into categories, so it is faster to read" },
];

const changes = [
  { title: "The feeling", before: "feeling-before", after: "feeling-after", text: "Before, the question was “How do you feel?” and there were 9 feelings. Now it asks about overspending, and there are 6." },
  { title: "The reason", before: "reason-before", after: "reason-after", text: "Before, people had to rate the purchase. Now they pick a reason, or they skip it." },
];

const app = [
  { screen: "phone-goals", title: "Goal setting", body: "People can set weekly and long-term goals and see what they achieved." },
  { screen: "phone-home", title: "Visual tracking", body: "People can see the month, the daily spending and which categories are over budget." },
  { screen: "phone-rebalanced", title: "Rebalance Budget", body: "People can move money from another category and see what changed." },
  { screen: "phone-chat", title: "Sense-i", body: "An AI helper with quick actions." },
];

export default function SpendSenseCaseStudy() {
  return (
    <CaseStudy
      href={href}
      lede="Many budgeting tools make people feel bad when they spend too much. We designed an app prototype that helps them change the budget and keep going."
      numbers={[
        { n: "37", text: "people answered our survey" },
        { n: "9", text: "interviews about money" },
        { n: "3", text: "people tested the design" },
        { n: "10", text: "weeks for the whole project" },
      ]}
      facts={[
        ["My role", "UX researcher. I was responsible for the synthesis and the Rebalance Budget flow."],
        ["Team", "Ashlesha Hadkar (PM and UX Designer), Michelle Tran (UX Researcher), Sifan Xue (Product and Visual Designer), and me"],
        ["Project", "10 weeks, UW HCDE"],
        ["Tools", "Figma, Qualtrics, Google Slides"],
      ]}
    >

      <InShort
        items={[
          { title: "The problem", body: "People who just started working make a budget, spend too much, feel guilty and stop tracking. We wanted to help them after they overspend." },
          { title: "What we found", body: "The main thing we saw was that people did not really know how much they were spending." },
          { title: "What we made", body: "We made a mobile app prototype. When people spend too much in one category, it suggests where to move money from. After the test, we cut the feelings from 9 to 6 and let people skip the reason." },
          { title: "What I did", body: "I designed the survey and the interview script, did one interview, put the findings together and ran one usability session. I also designed the whole Rebalance Budget flow." },
        ]}
      />

      <Section title="Ask how people feel before fixing the budget" short="My flow">
        <p className="cs-lead">When people go over budget, the app first asks, &ldquo;How do you feel about overspending?&rdquo; Then they finish the sentence “I overspent because,” and after that they can change the budget. I designed this flow.</p>
        <Overspent />
        <Rows rows={decisions} />
      </Section>

      <Section title="It is normal to overspend" short="The problem">
        <p className="cs-lead">Maybe your family visits, so you eat out more and pay for them. Many tools show this as a failure.</p>
        <p>We focused on people with 0 to 3 years of work experience. They are managing their own money for the first time. We found four problems with budgeting tools.</p>
        <Rows rows={problems} />
      </Section>

      <Section title="People did not really know how much they spent" short="The research">
        <p className="cs-lead">This was the main theme in the survey and the interviews.</p>
        <p>
          I designed the survey and the interview script. I did one of the 9 interviews and took notes for two more. Then I sorted the answers from all 37 people and the 9 interviews into themes. 20 people answered the two survey questions below.
        </p>
        <Bars
          title="What makes long‑term money goals hard"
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
        <Figure
          src="/work/spendsense/affinity-map.webp"
          width={1546}
          height={625}
          alt="Two boards of colored sticky notes, sorted into themes"
          caption="Part of our affinity map, from the survey and the interviews. Pain points are on the left, and what people want is on the right."
        />
        <h3>We designed for the Planner Who Falls Off</h3>
        <p>
          We looked at four types of users and chose this one. They make a budget but forget to check it. They feel guilty after they overspend, and they need help to start again. The other three were the Overwhelmed Starter, the Social Spender and the Goal-Driven Saver.
        </p>
        <h3>The question we designed for</h3>
        <p>How might we help people early in their careers understand their spending and save for their goals?</p>
        <p>We focused on spending habits, budgeting and setting goals. We sketched many ideas, like a money plant, a smart wallet and reminders. We chose to help people build small habits. Our planner feels guilty after they overspend and needs help to start again, so I designed the flow for that moment.</p>
      </Section>

      <Section title="We tested it with 3 people, then made it simpler" short="The test">
        <p className="cs-lead">After the test, we cut the feelings from 9 to 6 and let people skip the reason.</p>
        <p>We did one round with 3 people early in their careers, and I ran one of the sessions. In one task they used the support buddy flow. A support buddy can be a friend or Sense-i, our AI helper. In the other task they moved money from one category to another.</p>
        <div className="glance">
          {heard.map((h) => (
            <div key={h.text}>
              <People n={h.n} of={3} />
              <p><strong>{h.n} of 3</strong> {h.text}</p>
            </div>
          ))}
        </div>
        <Quote who="User 2, front-end engineer">It feels like doing homework. I wouldn’t want to go through this every time.</Quote>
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
        <p className="note">We only tested with 3 people, and User 1 and User 2 are both engineers. Other people may not like AI as much, so this is just an early sign.</p>
      </Section>

      <Section title="The app we ended with" short="The app">
        <p className="cs-lead">People can see where the money went, move money, and start again.</p>
        <ul className="wide screens">
          {app.map((a) => (
            <li key={a.title}>
              <img src={`/work/spendsense/${a.screen}.webp`} width={720} height={1500} loading="lazy" alt="" />
              <h3>{a.title}</h3>
              <p>{a.body}</p>
            </li>
          ))}
        </ul>
        {/* The Figma prototype (figma.com/make/pnGPe2xOxvLVFbHuznLGYX) shows visitors an error until its owner updates it. Link it here again when it opens. */}
        <p className="note">These are the four main parts of the prototype. The designers on our team made the visuals.</p>
        <Quote who="User 1, machine learning engineer">I like how these features are informing me what I can do better… I believe with these features, I will improve over time.</Quote>
        <h3>Other choices we made</h3>
        <Rows rows={others} />
        <h3>The design spec</h3>
        <p>Our team wrote a design spec for developers. It has the scope, the user flows, the interactions and the visual style. I did the Rebalance Budget flow in this spec.</p>
      </Section>

      <Section title="We did not launch it, so this is what I would check" short="What’s next">
        <h3>How we would know if it works</h3>
        <p>These are only ideas. First I would look at people who go over budget, and count how many are still tracking the next week. This tests our main idea. We can also count how many people start the Rebalance Budget flow and how many finish it.</p>
        <h3>Limits</h3>
        <p>We only had 10 weeks and 3 people to test with. Nobody on our team was a finance expert. We did not include financial education, like 401(k) plans and emergency funds. We also wanted to make the reflection more personal, like a map of your progress from the first day.</p>
        <h3>What I would do next</h3>
        <p>I want to talk to financial advisors. I also want to test if reflection really changes what people do over time.</p>
      </Section>

      <Section title="What I want to bring to healthcare" short="Healthcare">
        <p className="cs-lead">People also stop and start again with rehab, medication and exercise. What can we do for people the day after they stop?</p>
      </Section>
    </CaseStudy>
  );
}
