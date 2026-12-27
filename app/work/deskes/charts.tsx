import { Fragment, type CSSProperties } from "react";

// Both charts are drawn from the numbers in our report, tables 2 and 3 and chart 1.

const sides = [
  { place: "Kenya", key: "k", did: 5 / 8, points: "5 of 8", sus: 88.3 },
  { place: "Seattle", key: "s", did: 6 / 8, points: "6 of 8", sus: 72.5 },
];
const LOW = 60;
const HIGH = 90;
const top = (v: number) => 100 - ((v - LOW) / (HIGH - LOW)) * 100;
const line = (s: (typeof sides)[number]) => `M0 ${top(s.did * 100)}L100 ${top(s.sus)}`;

/** What people did on the left, what they said on the right. The lines cross, and that is the finding. */
export function DidAndSaid() {
  return (
    <figure className="cross">
      <div className="cross-head">
        <p><strong>What they did</strong> Success points, median</p>
        <p><strong>What they said</strong> Usability score, mean</p>
      </div>
      <div className="cross-plot">
        {/* Kenya is drawn last and gets a pen line around it, so it is the one people follow. */}
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          {[...sides].reverse().map((s) => (
            <Fragment key={s.key}>
              {s.key === "k" && <path className="edge" d={line(s)} />}
              <path className={s.key} d={line(s)} />
            </Fragment>
          ))}
        </svg>
        {sides.map((s) => (
          <div key={s.key}>
            <p className="cross-l" style={{ top: `${top(s.did * 100)}%` }}><b><span className="sr-only">Median success points, </span>{s.points}</b> <span>{s.place}</span></p>
            <p className="cross-r" style={{ top: `${top(s.sus)}%` }}><b><span className="sr-only">Mean usability score, </span>{s.sus}</b> <span>{s.place}</span></p>
          </div>
        ))}
      </div>
      <figcaption>
        3 people in Kenya and 6 in Seattle. Both sides are drawn on one scale out of 100, so 5 of 8 is 62.5 and 6 of 8 is 75. The chart only shows 60 to 90. The two sides measure different things, so only compare which group is higher.
      </figcaption>
    </figure>
  );
}

const people = [
  { id: "P6", score: 5, kenya: true },
  { id: "P7", score: 5.5, kenya: true },
  { id: "P9", score: 2, kenya: true },
  { id: "P1", score: 6 },
  { id: "P2", score: 6 },
  { id: "P3", score: 5 },
  { id: "P4", score: 7 },
  { id: "P5", score: 7 },
  { id: "P10", score: 6 },
];

/** Eight blocks for each person, filled for every success point they reached. */
export function Points() {
  return (
    <figure className="points">
      <h3>Success points each person reached, out of 8</h3>
      <ul>
        <li className="points-place" style={{ gridColumn: "1 / span 3" }} aria-hidden="true">Kenya</li>
        <li className="points-place" style={{ gridColumn: "4 / span 6" }} aria-hidden="true">Seattle</li>
        {people.map((p) => (
          <li key={p.id} className={p.kenya ? "k" : "s"}>
            <b>{p.score}<span className="sr-only"> of 8 points</span></b>
            <span className="points-col" aria-hidden="true">
              {Array.from({ length: 8 }, (_, i) => <i key={i} style={{ "--f": Math.max(0, Math.min(1, p.score - i)) } as CSSProperties} />)}
            </span>
            <span>{p.id}<span className="sr-only">, {p.kenya ? "Kenya" : "Seattle"}</span></span>
          </li>
        ))}
      </ul>
      <figcaption>P4, P5, P6, P9 and P10 used mobile, and the others used desktop. We did not use the data from one person in Kenya.</figcaption>
    </figure>
  );
}
