import type { CSSProperties } from "react";
import Link from "next/link";
import { Container } from "@/components/container";
import { Panel } from "@/components/panel";
import { Picture } from "@/components/pictures";
import { projects, type Project } from "@/lib/projects";

// What stands between people and the support they need, in the words of the people Teresa studied.
const walls = [
  { href: "/work/ctar-training", tone: "blue", says: "“I’ll only use it when I really need it.”", who: "Swallowing training, 30 older adults" },
  { href: "/work/deskes", tone: "yellow", says: "“There’s no way I can post here.”", who: "Mental wellness platform, Kenya" },
  { href: "/work/spendsense", tone: "peach", says: "They feel guilty after they overspend.", who: "SpendSense, a budgeting app" },
];

const playground = [
  { src: "/playground/motive.jpg", ratio: 1190 / 845, alt: "motive, an exercise trainer for older adults to use at home" },
  { src: "/playground/ruilong-illustrations.jpg", ratio: 1605 / 1800, alt: "Illustrations for a Ruilong tourist map" },
  { src: "/playground/chinatown-hacks-poster.jpg", ratio: 920 / 1200, alt: "Chinatown Hacks 2025 poster" },
];

function Tile({ project: p, quote }: { project: Project; quote?: { text: string; who: string } }) {
  return (
    <article className={quote ? "tile tile-big" : "tile"} data-tone={p.tone} data-toc={p.short}>
      <Link href={p.href}>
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
          <h3>{p.title}</h3>
          <div>
            <p className="tile-what">{p.what}</p>
            <p>{p.line}</p>
          </div>
        </div>
      </Link>
    </article>
  );
}

export default function Home() {
  const [first, ...rest] = projects;
  return (
    <div className="home">
      <Container size="wide" padded>
        <section className="gap" id="hero">
          <h1 className="sr-only">Teresa Yeh studies what stands between people and the support they need.</h1>
          <p className="gap-say" aria-hidden="true">Teresa Yeh studies what stands between</p>
          <div className="gap-field">
            <p className="gap-end" aria-hidden="true">people</p>
            {walls.map((w) => (
              <Link key={w.href} href={w.href} className="wall" data-tone={w.tone}>
                <span>{w.says}</span>
                <small>{w.who}</small>
              </Link>
            ))}
            <p className="gap-end gap-end-r" aria-hidden="true">and the support they need.</p>
          </div>
          <div className="gap-foot">
            <p>UX researcher in healthcare and behavior change</p>
            <p>MS in Human Centered Design &amp; Engineering, University of Washington, June 2027</p>
          </div>
        </section>

        <section className="work-grid" id="work">
          <h2 className="part">Work</h2>
          <Tile project={first} quote={{ text: "I might need a tech person or my kids to help me.", who: "One of the 30 people who tried the training" }} />
          {rest.map((p) => <Tile key={p.href} project={p} />)}
        </section>

        <section className="home-play" id="playground-teaser" data-toc="Playground">
          <h2 className="part">Playground</h2>
          <Link href="/playground">
            <div className="playground-strip">
              {playground.map((img) => (
                <div key={img.src} style={{ "--ratio": img.ratio } as CSSProperties}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={img.src} alt={img.alt} loading="lazy" />
                </div>
              ))}
            </div>
            <p>Illustration, packaging, posters and prototypes from school, internships and hackathons.</p>
          </Link>
        </section>

        <section className="home-hello" id="closing" data-toc="Contact">
          <p>Still curious? <a href="mailto:teresa.yeh1999@gmail.com">Let’s connect!</a></p>
        </section>
      </Container>
    </div>
  );
}
