// Both charts are drawn from the numbers in our report, tables 2 and 3 and chart 1.

const sides = [
  { place: "Kenya", key: "k", did: 5 / 8, points: "5 of 8", sus: 88.3 },
  { place: "Seattle", key: "s", did: 6 / 8, points: "6 of 8", sus: 72.5 },
];
const LOW = 55;
const HIGH = 95;
const top = (v: number) => 100 - ((v - LOW) / (HIGH - LOW)) * 100;

/** What people did on the left, what they said on the right. The lines cross, and that is the finding. */
export function DidAndSaid() {
  return (
    <figure className="cross">
      <div className="cross-head">
        <p><strong>What people did</strong> Success points, median</p>
        <p><strong>What people said</strong> Usability score (SUS), mean</p>
      </div>
      <div className="cross-plot">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          {sides.map((s) => <path key={s.key} className={s.key} d={`M0 ${top(s.did * 100)}L100 ${top(s.sus)}`} />)}
        </svg>
        {sides.map((s) => (
          <div key={s.key} className={`cross-${s.key}`}>
            <p className="cross-l" style={{ top: `${top(s.did * 100)}%` }}><b>{s.points}</b> <span>{s.place}</span></p>
            <p className="cross-r" style={{ top: `${top(s.sus)}%` }}><b>{s.sus}</b> <span>{s.place}</span></p>
          </div>
        ))}
      </div>
      <figcaption>
        3 people in Kenya and 6 in Seattle. Both sides use a scale up to 100, so 5 of 8 points sits at 62.5. The two measures are different, so please look at the order and not at how steep the lines are.
      </figcaption>
    </figure>
  );
}

const people = [
  { id: "P6", device: "phone", score: 5, kenya: true },
  { id: "P7", device: "computer", score: 5.5, kenya: true },
  { id: "P9", device: "phone", score: 2, kenya: true },
  { id: "P1", device: "computer", score: 6 },
  { id: "P2", device: "computer", score: 6 },
  { id: "P3", device: "computer", score: 5 },
  { id: "P4", device: "phone", score: 7 },
  { id: "P5", device: "phone", score: 7 },
  { id: "P10", device: "phone", score: 6 },
];

/** Eight blocks for each person, filled for every success point they reached. */
export function Points() {
  return (
    <figure className="points">
      <h3>How far each person got, out of 8 points</h3>
      <ul>
        {people.map((p) => (
          <li key={p.id} className={p.kenya ? "k" : "s"}>
            <b>{p.score}</b>
            <span className="points-col" aria-hidden="true">
              {Array.from({ length: 8 }, (_, i) => <i key={i} style={{ "--f": Math.max(0, Math.min(1, p.score - i)) } as React.CSSProperties} />)}
            </span>
            <span>{p.id}</span>
            <small>{p.device}</small>
          </li>
        ))}
      </ul>
      <p className="points-key"><span className="k">Kenya</span> <span className="s">Seattle</span></p>
    </figure>
  );
}
