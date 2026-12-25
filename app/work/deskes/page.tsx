import { CaseStudyHeader } from "@/components/case-study-header";
import { Container } from "@/components/container";
import { NextProject } from "@/components/next-project";
import { CaseStudyJsonLd, pageMetadata } from "@/lib/seo";

const path = "/work/deskes";
const title = "Də'skəs: usability study of a mental wellness platform in Kenya";
const description =
  "Usability case study: 9 remote sessions on a mental wellness platform for young people in Kenya. Kenyan participants scored it higher than the Seattle group, and none of them managed to post.";

export const metadata = pageMetadata({ path, title, description, ownImage: true, type: "article" });

const methods = [
  {
    label: "Three tasks",
    text: "Find content, create a post, and use the AI Assistant. The first two asked people to draw on their own lives and interests, because a made-up persona wouldn't show whether the content felt relevant to them.",
  },
  {
    label: "Observation",
    text: "Task success against 8 criteria, think-aloud, and structured notes. I designed the observation protocol so that note takers recorded the same things at the same level of detail and sessions could be compared.",
  },
  {
    label: "Self-report",
    text: "Ratings after each task, a System Usability Scale (SUS) score, and an interview. We used SUS because the client already used it across the wider program.",
  },
  {
    label: "Analysis",
    text: "Descriptive statistics by location and device, plus inductive thematic analysis in Atlas.ti. Two team members coded each transcript.",
  },
];

type Finding = {
  title: string;
  severity: "High" | "Medium";
  quote?: { text: string; who: string };
  evidence?: string;
  matters?: string;
  rec: string;
};

const findings: Finding[] = [
  {
    title: "People misread what the AI Assistant was for",
    severity: "High",
    quote: {
      text: "I think it should help me navigate the platform, that's all I'd need from an embedded AI assistant.",
      who: "P4, Seattle, mobile",
    },
    evidence:
      "5 of 9 participants expected a navigation or search tool. Many closed or ignored it, and several said they wouldn't return.",
    matters:
      "It was designed as a mental wellness consultant. On mobile it filled nearly half the home screen, so the misreading was also the first impression.",
    rec: "State its purpose in the opening message and on the home page.",
  },
  {
    title: "People couldn't tell who would see their posts",
    severity: "High",
    quote: {
      text: "I think one thing I do wish, especially if I were in a more sensitive topic, is I wish there was an option to make an anonymous post.",
      who: "P3, Seattle, desktop",
    },
    evidence:
      "3 of 6 Seattle participants were confused by “private,” “friends” and “logged in users.” 2 of 9 participants asked for anonymous posting.",
    matters: "Someone who isn't sure who can read a post about their mental health has a good reason not to write it.",
    rec: "Define each privacy setting in plain words, and offer anonymous posts.",
  },
  {
    title: "Safety guardrails felt limited",
    severity: "High",
    rec: "Set posting guidelines, and add ways to signal sensitive content.",
  },
  {
    title: "Posting was hard to find",
    severity: "High",
    quote: { text: "There's no way I can post here.", who: "P6, Kenya, mobile" },
    evidence:
      "None of the 3 Kenyan participants posted. All three stayed on the home page for the whole task. Two others struggled to find where to post.",
    matters:
      "The platform runs on what its members share. The problem appeared on mobile and desktop, which points to the structure of the site more than the device.",
    rec: "Let people post from any page.",
  },
  {
    title: "The home page hid most of the content",
    severity: "High",
    quote: {
      text: "It shows just a small set of blogs and it's not necessary that something I resonate with is there, and I did not see an option for looking more.",
      who: "P5, Seattle, mobile",
    },
    evidence: "2 participants found nothing that resonated with them. 3 more found something, but with difficulty.",
    matters: "Peer support depends on finding a story close to your own.",
    rec: "Link previews to full listings, and add a bottom navigation bar on mobile.",
  },
  {
    title: "Blogs, discussions, groups and pages looked the same",
    severity: "Medium",
    quote: {
      text: "I still am confused on the difference, and I think that would affect what do I share.",
      who: "P3, Seattle, desktop",
    },
    evidence: "3 of 9 participants couldn't tell the features apart, even after exploring the platform.",
    matters: "It adds to the privacy problem: people were unsure both who would read a post and where it belonged.",
    rec: "Reduce the number of features, and give each one an icon and a short description.",
  },
];

const nextSteps = [
  "Test in person with Kenyan participants, or include a Kenyan cultural liaison in remote sessions.",
  "Run a card sort before redesigning the content features, to learn how people group them.",
  "Study which trust signals, such as professional verification or community guidelines, make people more willing to share.",
];

export default function DeskesCaseStudy() {
  return (
    <article className="case-study">
      <CaseStudyJsonLd
        path={path}
        title={title}
        description={description}
        image="/work/deskes/cover.jpg"
        about={["Usability testing", "Mental health", "Cross-cultural research", "AI assistants", "System Usability Scale"]}
      />

      <section>
        <Container>
          <CaseStudyHeader
            title="Də'skəs Usability Study"
            lede="A mental wellness platform for young people in Kenya. Its Kenyan participants scored it higher than the Seattle group did, and none of them managed to post."
            tags={["Usability testing", "Mixed methods", "Mental health", "Cross-cultural research"]}
            role="UX Researcher. I owned the observation protocol, participant accounts, and bug documentation."
            timeline="Jan 2026 – Mar 2026 · UW HCDE sponsored project"
            team="Four MS HCDE students, sharing the study design, sessions, analysis and report"
            facts={[
              ["Client", "Consulting in Health Informatics"],
              ["Participants", "10 people aged 18–24 in Seattle and Kenya; 9 analyzed"],
            ]}
          />
          <figure className="cs-figure">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/work/deskes/cover.jpg"
              width={1601}
              height={801}
              alt="Də'skəs desktop home page showing the top navigation, an Activity feed of peer posts, a Files panel, and the AI Assistant chat window open in the corner."
            />
            <figcaption>The Də&apos;skəs home page we tested</figcaption>
          </figure>
        </Container>
      </section>

      <section>
        <Container>
          <h2>At a glance</h2>
          <div className="ctar-glance">
            <div>
              <h3>The question</h3>
              <p>
                Do young people understand what Də&apos;skəs is for, can they use it, and does its content feel relevant and
                supportive?
              </p>
            </div>
            <div>
              <h3>What we did</h3>
              <p>Watched 9 people use it in 60-minute remote sessions, then compared what they did with how they rated it.</p>
            </div>
            <div>
              <h3>What we found</h3>
              <p>
                None of the 3 Kenyan participants managed to post, yet they gave the platform a mean SUS score of 88. The
                overall average of 78 hid that.
              </p>
            </div>
            <div>
              <h3>What happened next</h3>
              <p>
                We delivered 20 findings rated by severity. The client confirmed they would inform the next development
                cycle.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <section>
        <Container>
          <h2>Why this study</h2>
          <p className="ctar-p">
            Young people in Kenya who need mental health support face stigma, few services and a shortage of trained
            practitioners. Də&apos;skəs is meant to help fill that gap with peer stories, community forums and an AI Assistant.
            It is part of the Imarisha Afya ya Akili (Enhancing Mental Wellness) initiative.
          </p>
          <p className="ctar-p">
            The platform was still being built, and the client wanted to know whether it worked for people before building
            more. Finishing a task wouldn&apos;t answer that alone. Someone can know how to post about their mental health and
            still decide not to.
          </p>
        </Container>
      </section>

      <section>
        <Container>
          <h2>How we studied it</h2>
          <p className="cs-lead">
            We collected behavior and opinion in the same session, because either one alone could mislead us.
          </p>
          <dl className="cs-rows">
            {methods.map((m) => (
              <div key={m.label}>
                <dt>{m.label}</dt>
                <dd>{m.text}</dd>
              </div>
            ))}
          </dl>
          <details className="ctar-details" style={{ marginTop: "var(--spacing-block)" }}>
            <summary>Who took part, and what got in the way</summary>
            <p>
              We recruited 6 people in Seattle through team connections. The client recruited 4 in Kenya using screening
              criteria. We excluded one Kenyan participant&apos;s data because of technical difficulties and a possible language
              barrier.
            </p>
            <p>
              Before testing, we documented 5 desktop and 4 mobile bugs. The most critical couldn&apos;t be fixed without
              risking the system&apos;s stability, so they stayed in the version people used.
            </p>
          </details>
        </Container>
      </section>

      <section>
        <Container>
          <h2>When ratings and behavior disagreed</h2>
          <p className="cs-lead">
            Kenyan participants completed less and rated the platform higher. One gave the posting task 5 out of 5 for ease
            without completing it.
          </p>
          <dl className="ctar-stats" style={{ marginTop: "var(--spacing-block)" }}>
            <div><dt>Kenya, median success</dt><dd>5 of 8</dd></div>
            <div><dt>Seattle, median success</dt><dd>6 of 8</dd></div>
            <div><dt>Kenya, mean SUS</dt><dd>88.3</dd></div>
            <div><dt>Seattle, mean SUS</dt><dd>72.5</dd></div>
          </dl>
          <figure className="cs-figure">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/work/deskes/success-criteria-chart.jpg"
              width={1043}
              height={648}
              loading="lazy"
              alt="Bar chart of success criteria score out of 8 per participant. Seattle participants P1 to P5 and P10 score between 5 and 7; Kenyan participants P6, P7 and P9 score 5, 5.5 and 2."
            />
            <figcaption>
              Success score per participant, out of 8. Kenyan participants in yellow, Seattle in blue. D = desktop, M = mobile.
            </figcaption>
          </figure>
          <p className="ctar-p">
            So we checked every rating against what we saw. Participants may have told us what they thought we wanted to hear,
            a known risk when researchers and participants come from different cultures. Recruitment, language and technical
            conditions also differed between the groups. With 3 Kenyan participants, we couldn&apos;t say which mattered, and
            the report says so.
          </p>
        </Container>
      </section>

      <section>
        <Container>
          <h2>What we found</h2>
          <p className="ctar-p">
            We rated 20 findings on a four-level severity scale so the client could decide what to fix first. These are the
            report&apos;s six key findings.
          </p>
          <div className="ctar-findings">
            {findings.map((f, i) => (
              <div key={f.title} className="ctar-finding">
                <h3>
                  <span aria-hidden="true">{i + 1}</span>
                  <b>
                    {f.title}
                    <small>{f.severity} severity</small>
                  </b>
                </h3>
                {f.quote && (
                  <blockquote className="ctar-quote">
                    <p>&ldquo;{f.quote.text}&rdquo;</p>
                    <p>{f.quote.who}</p>
                  </blockquote>
                )}
                <dl className="ctar-finding-cols">
                  {f.evidence && (
                    <div>
                      <dt>Evidence</dt>
                      <dd>{f.evidence}</dd>
                    </div>
                  )}
                  {f.matters && (
                    <div>
                      <dt>Why it matters</dt>
                      <dd>{f.matters}</dd>
                    </div>
                  )}
                  <div>
                    <dt>Recommendation</dt>
                    <dd>{f.rec}</dd>
                  </div>
                </dl>
              </div>
            ))}
          </div>
          <details className="ctar-details">
            <summary>Key findings table from the final report</summary>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/work/deskes/key-findings-table.jpg"
              width={1061}
              height={1139}
              loading="lazy"
              style={{ width: "100%", height: "auto", marginTop: "16px" }}
              alt="Table of the six key findings grouped by theme (Purpose, Safety and Privacy, Navigation), each with a severity rating and corresponding design considerations."
            />
          </details>
        </Container>
      </section>

      <section>
        <Container>
          <h2>Outcome and next steps</h2>
          <p className="cs-lead">
            The client confirmed the findings would inform the next development cycle. The study also raised a question for
            them to settle first: is Də&apos;skəs mainly an AI Assistant or a peer community?
          </p>
          <p className="ctar-p">
            Participants expected different things from each, and the design doesn&apos;t say which comes first. Several of the
            findings above trace back to that.
          </p>
          <h3 className="ctar-h3">What this study can&apos;t tell us</h3>
          <p className="ctar-p">
            Only 3 of the 9 participants came from the audience the platform is for. The findings show where people got stuck,
            not how common each problem is among young people in Kenya.
          </p>
          <h3 className="ctar-h3">What I would do next</h3>
          <ol className="cs-numlist">
            {nextSteps.map((n, i) => (
              <li key={n}>
                <span aria-hidden="true">{i + 1}</span>
                <div>{n}</div>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section>
        <Container>
          <h2>Reflection</h2>
          <p className="ctar-p">
            Participants gave the AI Assistant&apos;s purpose a median clarity rating of 4 out of 5, while 5 of 9 took it for a
            navigation or search tool. They were clear about it, and they were wrong. Our question measured confidence when we
            needed to measure understanding.
          </p>
          <p className="ctar-p">
            Next time I would ask people to say what a feature does before asking them to rate how clear it is.
          </p>
        </Container>
      </section>

      <section>
        <Container>
          <nav className="ctar-endnav" aria-label="More case studies">
            <NextProject current={path} />
          </nav>
        </Container>
      </section>
    </article>
  );
}
