import Link from "next/link";
import { Arrow } from "@/components/arrow";
import { Email } from "@/components/email";
import { Gallery } from "@/components/gallery";
import { Panel } from "@/components/panel";
import { Picture } from "@/components/pictures";
import { ProjectTitle } from "@/components/project-title";
import { StickyTitle } from "@/components/sticky-title";
import { Strip } from "@/components/strip";
import { getFeatured } from "@/lib/curius";
import { pieces } from "@/lib/playground";
import { project, projects, type Project } from "@/lib/projects";
import { essay } from "@/app/writing/voice-id/essay";
import { pageMetadata, siteDescription, siteTitle } from "@/lib/seo";

export const metadata = pageMetadata({ path: "/", title: siteTitle, description: siteDescription, ownImage: true });

// The highlights come from Curius, at most every 6 hours, like on the Reading page.
export const revalidate = 21600;

// What stands between people and the support they need, in the words of the people Teresa studied.
const walls = [
  { href: "/work/ctar-training", says: "“I’ll only use it when I really need it.”", name: "Swallowing training", more: ", 30\u00a0adults aged 50 and over" },
  { href: "/work/deskes", says: "“There’s no way I can post here.”", name: "Mental wellness platform", more: ", Kenya" },
  { href: "/work/spendsense", says: "They feel guilty after they overspend.", name: "SpendSense", more: ", a\u00a0budgeting app" },
];

/** A project. Its picture, its title, Teresa’s role and what came out of it line up with the project next to it. */
function WorkItem({ project: p, note }: { project: Project; note?: string }) {
  const id = p.href.split("/").pop();
  return (
    <article className="work" data-tone={p.tone}>
      <Link href={p.href} aria-labelledby={`${id}-title`} aria-describedby={`${id}-role ${id}-out`}>
        <Panel href={p.href}>
          <div className="work-pic">
            <Picture href={p.href} sizes="(max-width: 860px) calc(100vw - 48px), 60vw" />
            {note && <span>{note}</span>}
          </div>
        </Panel>
        <h3 id={`${id}-title`}><ProjectTitle title={p.title} /></h3>
        <p id={`${id}-role`}>{p.what}</p>
        <p id={`${id}-out`}>{p.line}</p>
      </Link>
    </article>
  );
}

export default async function Home() {
  const reading = await getFeatured();
  return (
    <div className="home">
      <div className="wrap">
        <section className="gap">
          <h1 className="sr-only">Teresa Yeh studies what stands between people and the support they need.</h1>
          <p className="gap-say" aria-hidden="true">Teresa Yeh studies what stands between</p>
          <div className="gap-field">
            <p className="gap-end" aria-hidden="true">people</p>
            {walls.map((w) => (
              <Link key={w.href} href={w.href} className="wall" data-tone={project(w.href).tone}>
                <span>{w.says}</span>
                <small>{w.name}<i>{w.more}</i></small>
              </Link>
            ))}
            <p className="gap-end" aria-hidden="true">and the <strong>support</strong> they need.</p>
          </div>
          <div className="gap-foot">
            <div>
              <p>UX researcher in healthcare and behavior change</p>
              <p>I do interviews, usability tests, surveys and statistics</p>
            </div>
            <div>
              <p>Looking for full-time UX research and human factors roles from June&nbsp;2027</p>
              <p>MS in Human Centered Design &amp; Engineering, University of Washington</p>
            </div>
          </div>
        </section>
      </div>

      <Strip />

      <section className="wrap giant-part" id="work" data-toc="Work">
        <h2 className="giant giant-work"><span>Work</span></h2>
        <StickyTitle>Work</StickyTitle>
        <div className="work-grid">
          {projects.map((p, i) => <WorkItem key={p.href} project={p} note={i === 0 ? "Stock photo" : undefined} />)}
        </div>
      </section>

      <section className="ground" id="thoughts" data-toc="Thoughts" data-tone="yellow">
        <div className="wrap">
          <h2 className="giant giant-think"><span>Thoughts</span></h2>
          <Link href={essay.path} className="sheet-think" aria-labelledby="essay-title" aria-describedby="essay-sub essay-hook essay-minutes">
            <h3 id="essay-title">{essay.title}</h3>
            <p className="sub" id="essay-sub">{essay.about}</p>
            <p id="essay-hook">{essay.hook}</p>
            <p className="sheet-foot"><span className="go">Read the essay <Arrow /></span> <span id="essay-minutes">{essay.minutes} min read</span></p>
          </Link>
        </div>
      </section>

      <section className="roll" id="playground" data-toc="Playground">
        <div className="wrap"><h2 className="giant giant-play"><span>Playground</span></h2></div>
        <Gallery pieces={pieces} preview />
        <div className="wrap"><Link className="go" href="/playground">Explore all design work <Arrow /></Link></div>
      </section>

      <section className="ground" id="reading" data-toc="Reading" data-tone="lilac">
        <div className="wrap">
          <h2 className="giant giant-read"><span>Reading</span></h2>
          <Link href="/reading" className="marked">
            {reading.map((r) => (
              <figure key={r.id}>
                <blockquote>{r.marked}</blockquote>
                <figcaption>{r.title}, {r.source}</figcaption>
              </figure>
            ))}
            <p className="go">Papers and articles I save, with the passages I highlighted <Arrow /></p>
          </Link>
        </div>
      </section>

      <div className="hello" data-tone="blue">
        <div className="wrap"><p>Still curious?</p> <Email>Let’s connect <Arrow out /></Email></div>
      </div>
    </div>
  );
}
