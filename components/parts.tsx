import type { ReactNode } from "react";

// The building blocks of a case study. About uses the same ones, so every page reads the same way.

const slug = (text: string) => text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/** One numbered part. `short` is the name in the outline on the left, two or three words at most. */
export function Section({ title, short, children }: { title: string; short: string; children: ReactNode }) {
  return (
    <section id={slug(short)} data-toc={short}>
      <h2>{title}</h2>
      {children}
    </section>
  );
}

/** The whole project in three or four short answers. */
export function InShort({ items }: { items: { title: string; body: ReactNode }[] }) {
  return (
    <Section title="In short" short="In short">
      <div className="glance">
        {items.map((x) => (
          <div key={x.title}>
            <h3>{x.title}</h3>
            <p>{x.body}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}

export type Row = { title: string; body: ReactNode; note?: ReactNode };

/** A name on the left and what it means on the right. */
export function Rows({ rows, even }: { rows: Row[]; even?: boolean }) {
  return (
    <dl className={even ? "cs-rows cs-even" : "cs-rows"}>
      {rows.map((r) => (
        <div key={r.title}>
          <dt>{r.title}</dt>
          <dd>{r.body}{r.note && <small>{r.note}</small>}</dd>
        </div>
      ))}
    </dl>
  );
}

/** A numbered list. Each step is one sentence, or a title with a sentence under it. */
export function Steps({ steps }: { steps: (string | { title: string; body: string })[] }) {
  return (
    <ol className="cs-steps">
      {steps.map((s, i) => (
        <li key={typeof s === "string" ? s : s.title}>
          <span aria-hidden="true">{i + 1}</span>
          <div>{typeof s === "string" ? s : <><strong>{s.title}</strong>{s.body}</>}</div>
        </li>
      ))}
    </ol>
  );
}

type FigureProps = { src: string; alt: string; caption: string; width: number; height: number; small?: boolean };

export function Figure({ src, alt, caption, width, height, small }: FigureProps) {
  return (
    <figure className={small ? "cs-figure small" : "cs-figure"}>
      <img src={src} alt={alt} width={width} height={height} loading="lazy" />
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

/** One voice from the study. `loud` is the one big moment on a page. */
export function Quote({ children, who, loud }: { children: string; who: string; loud?: boolean }) {
  return (
    <blockquote className={loud ? "loud wide" : "quote"}>
      <p>&ldquo;{children}&rdquo;</p>
      <p>{who}</p>
    </blockquote>
  );
}
