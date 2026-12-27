import type { ReactNode } from "react";

// Small drawings of the numbers, in blue pen and marker like the Pebble sketches.

/** One small person for each participant. The filled ones are the people the sentence is about. The words next to it say the same. */
export function People({ n, of }: { n: number; of: number }) {
  return (
    <svg className="people" viewBox={`0 0 ${of * 26} 40`} style={{ width: of * 24 }} aria-hidden="true">
      {Array.from({ length: of }, (_, i) => (
        <g key={i} className={i < n ? "in" : undefined} transform={`translate(${i * 26} 0)`}>
          <circle cx="12" cy="10" r="7.5" />
          <path d="M2 38V33C2 26 6 22 12 22S22 26 22 33V38Z" />
        </g>
      ))}
    </svg>
  );
}

type Bar = { label: string; value: number; show?: string; on?: boolean };

/** Bars with the label and the number written out, so nothing depends on color. `short` is for short labels, they line up with the names in Rows. */
export function Bars({ title, max, bars, short, children }: { title?: string; max: number; bars: Bar[]; short?: boolean; children?: ReactNode }) {
  return (
    <figure className={short ? "bars short" : "bars"}>
      {title && <h3>{title}</h3>}
      <ul>
        {bars.map((b) => (
          <li key={b.label} className={b.on === false ? "off" : undefined}>
            <span className="bars-label">{b.label}</span>
            <span className="bars-track">
              <i aria-hidden="true" style={{ width: `${(b.value / max) * 100}%` }} />
              <span className="bars-value">{b.show ?? b.value}</span>
            </span>
          </li>
        ))}
      </ul>
      {children && <figcaption>{children}</figcaption>}
    </figure>
  );
}

export type FindingData = {
  title: string;
  /** How many people, and what they did. Leave it out when nobody counted. */
  count?: { n: number; of: number; text: string };
  text: ReactNode;
  quote?: string;
  who?: string;
  fix: string;
  tag?: string;
};

/** One finding. The number first, or the title when nobody counted. Then one voice, what happened, and what to do about it. */
export function Finding({ title, count, text, quote, who, fix, tag, fixLabel }: FindingData & { fixLabel: string }) {
  const words = (
    <div className="find-t">
      {count && <h3>{title}</h3>}
      {quote && (
        <blockquote>
          <p>&ldquo;{quote}&rdquo;</p>
          {who && <p className="find-who">{who}</p>}
        </blockquote>
      )}
      <p>{text}</p>
      <p><strong>{fixLabel}</strong> {fix}</p>
    </div>
  );
  return (
    <div className="find">
      {count && words}
      <div className="find-n">
        {count ? (
          <>
            <p className="find-big">{count.n} of {count.of}</p>
            <People n={count.n} of={count.of} />
            <p>{count.text}</p>
          </>
        ) : (
          <h3>{title}</h3>
        )}
        {tag && <p className="find-tag">{tag}</p>}
      </div>
      {!count && words}
    </div>
  );
}
