import Link from "next/link";
import { Container } from "@/components/container";
import { Section } from "@/components/section";
import { Tags } from "@/components/tags";
import { projects } from "@/lib/projects";
import { getReading } from "@/lib/curius";

// Same schedule as the Reading page, so the preview stays current.
export const revalidate = 21600;

const playgroundPreview = [
  { src: "/playground/pebble.jpg", alt: "Pebble, a small squeezable object for patients at clinic visits" },
  { src: "/playground/ruilong-illustrations.jpg", alt: "Illustrations for a Ruilong tourist map" },
  { src: "/playground/chinatown-hacks-poster.jpg", alt: "Chinatown Hacks 2025 poster" },
];

const skills = [
  {
    title: "Interview and observe",
    proof: "Interviews with speech therapists and adults over 50. Remote think-aloud sessions with participants in Seattle and Kenya.",
  },
  {
    title: "Measure",
    proof: "Surveys and statistics: structural equation modeling for my thesis, and nonparametric tests for a survey of 37 adults with mobility disabilities.",
  },
  {
    title: "Turn findings into design",
    proof: "Trained in industrial design. I worked with engineers, a game studio and speech therapists to take a training device from research to a working prototype.",
  },
  {
    title: "Work in two languages",
    proof: "Native Mandarin and professional English.",
  },
];

export default async function Home() {
  const reading = ((await getReading()) ?? []).slice(0, 3);

  return (
    <div className="home-page">
      <Container size="wide" padded>
        {/* Intro */}
        <section id="hero" style={{ padding: 0 }}>
          <p className="wordmark" style={{ fontSize: "clamp(48px, 6vw, 76px)", lineHeight: 1 }}>
            Teresa Yeh
          </p>
          <h1
            style={{
              fontSize: "clamp(24px, 2.6vw, 32px)",
              fontWeight: 400,
              lineHeight: 1.25,
              letterSpacing: "-0.02em",
              color: "var(--foreground)",
              marginTop: "16px",
              maxWidth: "820px",
            }}
          >
            <span className="sr-only">Teresa Yeh </span>studies what stands between{" "}<br className="br-desktop" />
            people and the support they need.
          </h1>
          <p style={{ fontSize: "15px", lineHeight: 1.6, color: "var(--foreground-muted)", marginTop: "16px", maxWidth: "640px" }}>
            UX researcher in healthcare and behavior change. I&apos;m finishing an MS in Human Centered Design &amp;
            Engineering at the University of Washington (June 2027), after a background in industrial design and a
            master&apos;s thesis on swallowing training for older adults.
          </p>
        </section>

        {/* Selected work: all three visible without scrolling on a laptop */}
        <section id="work" data-toc="Selected work" aria-label="Selected work" style={{ padding: 0 }}>
          <ul className="home-work">
            {projects.map((p) => (
              <li key={p.href}>
                <Link href={p.href} className="work-card" style={{ borderBottom: "none", color: "inherit" }}>
                  <div className="sec-img">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={p.image} alt={p.alt} style={{ objectPosition: p.imagePosition ?? "center" }} />
                  </div>
                  <h2 className="sec-title">{p.title}</h2>
                  <p className="sec-meta">{p.meta}</p>
                  <Tags items={p.tags.slice(0, 3)} />
                  <p className="home-work-brief">{p.brief}</p>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        {/* What I do, each with the work behind it */}
        <Section label="What I do" id="what-i-do">
          <dl className="cs-rows cs-rows-ruled home-skills">
            {skills.map((k) => (
              <div key={k.title}>
                <dt>{k.title}</dt>
                <dd>{k.proof}</dd>
              </div>
            ))}
          </dl>
        </Section>

        {/* Reading: the three latest saves; hidden if Curius can't be reached */}
        {reading.length > 0 && (
          <Section label="Reading" id="reading-teaser">
            <Link href="/reading" className="work-card" style={{ display: "block", borderBottom: "none", color: "inherit" }}>
              <h2 className="sec-title">What I&apos;ve been reading</h2>
              <p className="sec-text" style={{ marginTop: "10px" }}>
                Research and product design, with the passages I highlighted.
              </p>
              <ul className="home-reading">
                {reading.map((item) => (
                  <li key={item.id}>
                    <h3>{item.title}</h3>
                    <p className="sec-meta">{item.source}</p>
                    {item.highlights[0] && <p className="home-reading-quote">{item.highlights[0]}</p>}
                  </li>
                ))}
              </ul>
              <p className="sec-link">See all reading →</p>
            </Link>
          </Section>
        )}

        {/* Playground */}
        <Section label="Playground" id="playground-teaser">
          <Link href="/playground" className="work-card" style={{ display: "block", borderBottom: "none", color: "inherit" }}>
            <h2 className="sec-title">Visual and interaction side projects</h2>
            <p className="sec-text" style={{ marginTop: "10px" }}>
              Illustration, packaging, posters and prototypes from school, internships and hackathons.
            </p>
            <div className="playground-strip">
              {playgroundPreview.map((img) => (
                <div key={img.src} className="sec-img" style={{ aspectRatio: "4 / 3", marginTop: 0 }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={img.src} alt={img.alt} loading="lazy" />
                </div>
              ))}
            </div>
            <p className="sec-link">See the playground →</p>
          </Link>
        </Section>

        {/* Contact */}
        <Section label="Contact" id="closing">
          <p style={{ fontSize: "clamp(18px, 2vw, 22px)", lineHeight: 1.45, fontWeight: 300, color: "var(--foreground)" }}>
            Still curious?{" "}
            <a href="mailto:teresa.yeh1999@gmail.com" style={{ color: "var(--accent)", borderBottom: "1px solid var(--accent)" }}>
              Let&apos;s connect!
            </a>
          </p>
        </Section>
      </Container>
    </div>
  );
}
