// A simple version of the SmartPLS model. Only the strongest path has its number here, 0.788.
const inputs = ["Enjoying the training", "Confidence", "Clear goals", "Clear feedback", "Easy to use", "The right level of challenge"];

export function FlowModel() {
  return (
    <figure className="model">
      <svg viewBox="0 0 820 300" aria-hidden="true">
        {inputs.map((name, i) => {
          const y = 24 + i * 48;
          return (
            <g key={name}>
              <path className={i === 0 ? "on" : undefined} strokeDasharray={name === "Clear goals" ? "4 6" : undefined} d={`M250 ${y} C340 ${y} 330 144 420 144`} />
              <text x="0" y={y + 6} className={i === 0 ? "hot" : undefined}>{name}</text>
            </g>
          );
        })}
        <text x="318" y="44" className="hot">0.788</text>
        <text x="432" y="150">Focus (flow)</text>
        <path d="M552 144 H584" />
        <text x="596" y="150">Liking it</text>
        <path d="M680 144 H708" />
        <text x="720" y="141">Wanting</text>
        <text x="720" y="163">to continue</text>
      </svg>
      <p className="words">Enjoying the training had the strongest link to flow, 0.788. Confidence, clear feedback, ease of use and the right level of challenge were weaker, and clear goals had a negative link. Flow was linked to a better attitude, and that was linked to wanting to continue.</p>
      <figcaption>
        A simple version of my SmartPLS model. The thick line is the strongest link, and the dashed line is negative. The other five links were weaker.
      </figcaption>
    </figure>
  );
}
