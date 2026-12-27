// A simple version of the SmartPLS model. Only the strongest path has its number here, 0.788.
// `from` is where the line starts on the wide drawing, a little after its label.
const inputs = [
  { name: "Enjoying the training", from: 161 },
  { name: "Confidence", from: 95 },
  { name: "Clear goals, negative link", from: 192 },
  { name: "Clear feedback", from: 124 },
  { name: "Easy to use", from: 96 },
  { name: "The right level of challenge", from: 206 },
];
// The strongest line is drawn last, so no other line crosses it.
const order = [1, 2, 3, 4, 5, 0];
const line = (i: number) => ({ className: i === 0 ? "on" : undefined, strokeDasharray: i === 2 ? "4 6" : undefined });
const label = (i: number) => (i === 0 ? "hot" : undefined);

/** From left to right on a big screen, from top to bottom on a phone. */
export function FlowModel() {
  return (
    <figure className="model">
      <p className="sr-only">
        Enjoying the training had the strongest link to flow, 0.788. Confidence, clear feedback, ease of use and the right level of challenge were weaker, and clear goals had a negative link. Flow was linked to liking the system, and that was linked to wanting to continue.
      </p>
      <svg className="model-wide" viewBox="0 0 740 288" aria-hidden="true">
        {order.map((i) => {
          const y = 20 + i * 48;
          return <path key={i} {...line(i)} d={`M${inputs[i].from} ${y} H208 C290 ${y} 290 140 372 140`} />;
        })}
        {inputs.map((x, i) => <text key={x.name} x="0" y={25 + i * 48} className={label(i)}>{x.name}</text>)}
        <text x="286" y="44" className="hot">0.788</text>
        <text x="384" y="145">Focus (flow)</text>
        <path d="M480 140 H520" />
        <text x="532" y="145">Liking it</text>
        <path d="M598 140 H638" />
        <text x="650" y="134">Wanting</text>
        <text x="650" y="156">to continue</text>
      </svg>
      <svg className="model-tall" viewBox="0 0 342 372" aria-hidden="true">
        {order.map((i) => {
          const y = 16 + i * 36;
          return <path key={i} {...line(i)} d={`M52 ${y} C20 ${y} 10 ${y + (236 - y) * 0.45} 10 236`} />;
        })}
        {inputs.map((x, i) => <text key={x.name} x="64" y={21 + i * 36} className={label(i)}>{x.name}{i === 0 && ", 0.788"}</text>)}
        <text x="0" y="262">Focus (flow)</text>
        <path d="M10 274 V298" />
        <text x="0" y="318">Liking it</text>
        <path d="M10 330 V354" />
        <text x="0" y="372">Wanting to continue</text>
      </svg>
      <figcaption>A simple version of my SmartPLS model. The thick line is the strongest link. The other five links to focus were weaker.</figcaption>
    </figure>
  );
}
