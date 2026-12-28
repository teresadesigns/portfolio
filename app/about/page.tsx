import { LINKEDIN, pageMetadata, ProfileJsonLd } from "@/lib/seo";
import { Email } from "@/components/email";
import { Rows, Section } from "@/components/parts";

export const metadata = pageMetadata({
  path: "/about",
  markdown: true,
  title: "About Teresa Yeh, UX researcher",
  description:
    "Teresa Yeh is a UX researcher who wants to know why people keep using, or stop using, things that are made to help them. Resume and contact.",
});

const skills = [
  { title: "Research methods", body: "Mixed-methods research design, usability testing and moderation, user interviews, survey design, thematic analysis, and statistical analysis with Spearman’s correlation, the Mann‑Whitney U test, the Kruskal‑Wallis H test and PLS‑SEM" },
  { title: "Tools", body: "Atlas.ti, SmartPLS, Python and Excel for analysis and charts, Tableau, Figma" },
  { title: "Domains", body: "Healthcare, human factors, behavior change, accessibility, aging and rehabilitation, assistive technology" },
  { title: "More projects", body: "A survey study on cultural values and disability identity with 37 people, a home training system for people with COPD with a team of 7, and an internship at CRE8 Design in Taipei. They are on my resume." },
];

export default function AboutPage() {
  return (
    <article className="case-study about" data-tone="blue">
      <ProfileJsonLd />
      <header className="top">
        <div className="top-band">
          <div className="top-in wrap">
            <div className="top-say">
              <h1>Hi, I’m Teresa.</h1>
              <div>
                <p>
                  I’m a UX researcher, and I work on healthcare and behavior change. I want to know why people keep using, or stop using, things that are made to help them.
                </p>
                <p>
                  Sometimes people don’t know about them, or they cannot get them. And sometimes, I’ve learned, the problem is the design.
                </p>
              </div>
            </div>
            <div className="top-pic">
              <div className="pic">
                <img className="pic-photo" src="/about/teresa.webp?v=portrait" width={1216} height={1216} fetchPriority="high" alt="Teresa Yeh smiling, with palm trees and water in the background" />
              </div>
            </div>
          </div>
        </div>
        <div className="wrap">
          <dl className="facts">
            <div><dt>Now</dt><dd>MS in Human Centered Design &amp; Engineering, University of Washington, graduating June&nbsp;2027</dd></div>
            <div><dt>Before</dt><dd>B.Des and M.Des in industrial design, Tatung University, Taiwan</dd></div>
            <div><dt>Looking for</dt><dd>Full-time UX research and human factors roles from June&nbsp;2027</dd></div>
            <div>
              <dt>Contact</dt>
              <dd>
                <p><Email /></p>
                <p><a href={LINKEDIN} target="_blank" rel="noopener">LinkedIn</a></p>
                <p><a href="/resume.pdf" target="_blank" rel="noopener">Resume (PDF)</a></p>
              </dd>
            </div>
          </dl>
        </div>
      </header>

      <Section title="What I can do" short="What I can do">
        <Rows rows={skills} />
      </Section>

      <Section title="Why do people not use good designs?" short="My question">
        <p className="cs-lead">
          I studied industrial design in Taiwan, and this question always bothered me.
        </p>
        <p>
          I worked on assistive technology, healthcare and a humanitarian toolkit for communities in Kenya. I saw that simple designs often reached more people, because they fit the budget, the supplies and the way people already work.
        </p>
        <p>
          This question became personal because of my grandmother. She was a farmer’s wife. She learned to read as an adult, and she took painting classes when she was older. After my grandfather passed away, I watched her slowly withdraw. Then she had Parkinson’s and dementia. When she could not remember my name anymore, it was already too late to help early. There was treatment, but it was hard to know when to act and what to do.
        </p>
        <p>
          In my master’s thesis, I designed a swallowing training game for older adults. I used Flow Theory and interviews with speech therapists. But when I tested it with people, I saw that the design was based on what I thought would motivate them. They had their own habits and their own reasons. I felt I needed to learn more about research, so I came to the University of Washington for the MS in Human Centered Design &amp; Engineering.
        </p>
      </Section>

      <Section title="What I care about" short="What I care about">
        <p className="cs-lead">I like to work on things that affect people for a long time, like health, daily habits and well-being.</p>
        <p>
          I try to find the real cause first. I care more about whether people keep using something than whether it looks new.
        </p>
      </Section>
    </article>
  );
}
