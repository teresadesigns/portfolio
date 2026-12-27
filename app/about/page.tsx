import { pageMetadata } from "@/lib/seo";
import { Container } from "@/components/container";

export const metadata = pageMetadata({
  path: "/about",
  markdown: true,
  title: "About",
  description:
    "Teresa Yeh is a UX researcher and MS HCDE student at the University of Washington, focused on healthcare, behavior change, and long-term adoption.",
});

const skills = [
  { label: "Research methods", text: "Mixed-methods research design, usability testing and moderation, user interviews, survey design, thematic analysis, accessibility audits, and statistical analysis with Spearman’s, Mann-Whitney U and SEM" },
  { label: "Tools", text: "Atlas.ti, SmartPLS, Python and Excel for analysis and charts, Tableau, Figma" },
  { label: "Domains", text: "Healthcare, behavior change, accessibility, aging and rehabilitation, assistive technology" },
];

export default function AboutPage() {
  return (
    <article className="case-study about" data-tone="blue">
      <header className="top">
        <div className="top-band">
          <div className="top-in">
            <div className="top-say">
              <h1>Hi, I’m Teresa.</h1>
              <div>
                <p>
                  I’m a UX researcher, and I work on healthcare and behavior change. I want to know why people keep using, or stop using, things that are made to help them.
                </p>
                <p>
                  Sometimes people don’t know about it, or they cannot get it. And sometimes, I’ve learned, the problem is the design.
                </p>
              </div>
            </div>
            <div className="top-pic">
              <div className="pic">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img className="pic-photo" src="/about/teresa.jpg" width={960} height={960} alt="Teresa Yeh smiling, with palm trees and water in the background" />
              </div>
            </div>
          </div>
        </div>
        <div className="top-under">
          <dl className="facts">
            <div><dt>Now</dt><dd>MS in Human Centered Design &amp; Engineering, University of Washington, June 2027</dd></div>
            <div><dt>Before</dt><dd>B.Des and M.Des in industrial design, Tatung University, Taiwan</dd></div>
            <div><dt>Résumé</dt><dd><a href="/resume.pdf" target="_blank" rel="noopener">Open my résumé (PDF)</a></dd></div>
            <div>
              <dt>Contact</dt>
              <dd>
                <a href="mailto:teresa.yeh1999@gmail.com">teresa.yeh1999@gmail.com</a>
                <br />
                <a href="https://www.linkedin.com/in/teresa-yeh" target="_blank" rel="noopener noreferrer">LinkedIn</a>
              </dd>
            </div>
          </dl>
        </div>
      </header>

      <section>
        <Container>
          <h2>Why do people not use good designs?</h2>
          <p className="cs-lead">
            I studied industrial design in Taiwan, and one question always bothered me. Why do people not use so many good designs?
          </p>
          <p>
            I worked on assistive technology, healthcare and a humanitarian toolkit for communities in Kenya. I saw that simple designs often reached more people, because they fit the budget, the supplies and the way people already work.
          </p>
          <p>
            This question became personal because of my grandmother. She was a farmer’s wife. She learned to read as an adult, and she took painting classes when she was older. After my grandfather passed away, I watched her slowly withdraw. Then she had Parkinson’s and dementia. When she could not remember my name anymore, it was already too late to help early. There was treatment. It was hard to know when to act and what to do.
          </p>
          <p>
            In my master’s thesis, I designed a swallowing training game for older adults. I used Flow Theory and interviews with speech therapists. But when I tested it with people, I saw that the design was based on what I thought would motivate them. They had their own habits and their own reasons. I felt I needed to learn more about research, so I came to the University of Washington for the M.S. in Human Centered Design &amp; Engineering.
          </p>
        </Container>
      </section>

      <section>
        <Container>
          <h2>What I care about</h2>
          <p className="cs-lead">I like to work on things that affect people for a long time, like health, daily habits and well-being.</p>
          <p>
            I try to find the real cause first. I care more about whether people can use something for a long time than whether it looks new.
          </p>
        </Container>
      </section>

      <section>
        <Container>
          <h2>What I can do</h2>
          <dl className="cs-rows">
            {skills.map((s) => (
              <div key={s.label}><dt>{s.label}</dt><dd>{s.text}</dd></div>
            ))}
          </dl>
        </Container>
      </section>
    </article>
  );
}
