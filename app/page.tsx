import type { CSSProperties } from "react";
import Link from "next/link";
import { Panel } from "@/components/panel";
import { Picture } from "@/components/pictures";
import { getFeatured } from "@/lib/curius";
import { project, projects, type Project } from "@/lib/projects";
import { EMAIL, pageMetadata, siteDescription, siteTitle } from "@/lib/seo";

export const metadata = pageMetadata({ path: "/", title: siteTitle, description: siteDescription, ownImage: true });

// Two highlights come from Curius, at most every 6 hours, like on the Reading page.
export const revalidate = 21600;

// What stands between people and the support they need, in the words of the people Teresa studied.
const walls = [
  { href: "/work/ctar-training", says: "“I’ll only use it when I really need it.”", name: "Swallowing training", more: ", 30\u00a0adults aged 50 and over" },
  { href: "/work/deskes", says: "“There’s no way I can post here.”", name: "Mental wellness platform", more: ", Kenya" },
  { href: "/work/spendsense", says: "They feel guilty after they overspend.", name: "SpendSense", more: ", a\u00a0budgeting app" },
];

const playground = [
  { src: "/playground/motive.webp", size: [1187, 845], alt: "motive, an exercise trainer for older adults to use at home" },
  { src: "/playground/ruilong-illustrations.webp", size: [1320, 1493], alt: "Illustrations for a Ruilong tourist map" },
  { src: "/playground/chinatown-hacks-poster.webp", size: [920, 1200], alt: "Chinatown Hacks 2025 poster" },
];

function Tile({ project: p, quote }: { project: Project; quote?: { text: string; who: string } }) {
  const id = p.href.split("/").pop();
  return (
    <article className={quote ? "tile tile-big" : "tile"} data-tone={p.tone}>
      <Link href={p.href} aria-labelledby={`${id}-title`} aria-describedby={`${id}-more`}>
        <Panel href={p.href}><div className="tile-panel">
          <Picture href={p.href} />
          {quote && (
            <blockquote>
              <p>&ldquo;{quote.text}&rdquo;</p>
              <footer>{quote.who}</footer>
            </blockquote>
          )}
        </div></Panel>
        <div className="tile-words">
          <h3 id={`${id}-title`}>{p.title}</h3>
          <div id={`${id}-more`}>
            <p className="tile-what">{p.what}</p>
            <p>{p.line}</p>
          </div>
        </div>
      </Link>
    </article>
  );
}

export default async function Home() {
  const [first, ...rest] = projects;
  const reading = await getFeatured();
  return (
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
          <p>UX researcher in healthcare and behavior change</p>
          <div>
            <p>Looking for full-time UX research and human factors roles from June&nbsp;2027</p>
            <p>MS in Human Centered Design &amp; Engineering, University of Washington</p>
          </div>
        </div>
      </section>

      <section className="home-part" id="work" data-toc="Work">
        <h2>Work</h2>
        <div className="work-grid">
          <Tile project={first} quote={{ text: "I might need a tech person or my kids to help me.", who: "One of the 30 people who tried the training. The photo is a stock photo." }} />
          {rest.map((p) => <Tile key={p.href} project={p} />)}
        </div>
      </section>

      <section className="home-part" id="playground" data-toc="Playground">
        <Link href="/playground" className="home-more">
          <h2>Playground</h2>
          <div className="strip">
            {playground.map(({ src, size: [w, h], alt }) => (
              <img key={src} src={src} width={w} height={h} alt={alt} loading="lazy" style={{ "--ratio": w / h } as CSSProperties} />
            ))}
          </div>
          <p><span className="go">Products for older adults, illustration, packaging and posters</span> from school, an internship and hackathons.</p>
        </Link>
      </section>

      <section className="home-part" id="reading" data-toc="Reading">
        <Link href="/reading" className="home-more">
          <h2>Reading</h2>
          {reading.length > 0 && (
            <div className="home-marks">
              {reading.map((r) => (
                <div key={r.id}>
                  <blockquote><mark>{r.marked}</mark></blockquote>
                  <p>{r.title}</p>
                  <p>{r.source}</p>
                </div>
              ))}
            </div>
          )}
          <p><span className="go">Papers and articles I save</span>, with the passages I highlighted.</p>
        </Link>
      </section>

      <p className="hello">Still curious? <a href={`mailto:${EMAIL}`}>Let’s connect <span aria-hidden="true">↗</span></a></p>
    </div>
  );
}
