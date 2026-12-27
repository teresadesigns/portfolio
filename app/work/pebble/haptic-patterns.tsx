// Vibration strength (0 to 100) over time, read from the .wav files exported from Hapticlabs.
const patterns = [
  {
    title: "Calling",
    text: "The buzzes get stronger while you hold, then a sharp double tap says the call is sent.",
    seconds: "5.2",
    levels: [49, 0, 0, 0, 75, 75, 0, 0, 0, 0, 0, 0, 0, 0, 6, 9, 11, 13, 15, 16, 17, 18, 19, 19, 19, 19, 19, 19, 19, 19, 19, 19, 20, 20, 20, 7, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 16, 18, 20, 20, 20, 21, 21, 21, 21, 21, 21, 21, 21, 21, 21, 22, 23, 23, 24, 25, 27, 16, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 23, 25, 27, 27, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 29, 29, 30, 30, 32, 34, 14, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 9, 27, 30, 32, 33, 34, 34, 34, 34, 34, 34, 34, 34, 34, 34, 34, 34, 34, 34, 35, 36, 37, 38, 39, 41, 44, 44, 0, 0, 0, 0, 0, 0, 89, 0, 0, 0, 72, 90],
  },
  {
    title: "Not yet",
    text: "Two soft buzzes that fade out.",
    seconds: "1.4",
    levels: [41, 41, 40, 38, 37, 35, 35, 34, 34, 33, 32, 31, 31, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 29, 29, 27, 26, 25, 24, 23, 21, 19, 16, 15, 12, 8, 3, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 41, 41, 41, 39, 38, 37, 35, 34, 34, 34, 33, 32, 31, 31, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 29, 29, 27, 26, 25, 24, 23, 21, 19, 16, 12, 12, 6, 3],
  },
  {
    title: "Your companion is coming",
    text: "Three quick pulses, and each one is stronger.",
    seconds: "0.8",
    levels: [21, 23, 24, 24, 26, 27, 27, 27, 27, 28, 28, 29, 29, 29, 30, 30, 30, 30, 30, 30, 26, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 6, 28, 31, 36, 36, 38, 40, 41, 42, 43, 44, 44, 45, 45, 45, 45, 46, 46, 46, 47, 47, 47, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 41, 43, 45, 47, 48, 50, 51, 52, 52, 53, 53, 54, 54, 54, 54, 55, 55, 55, 55, 55, 53, 50, 45, 41, 36, 33, 30, 27, 24, 21, 19, 18, 14, 14, 11, 11, 9, 6, 6, 6, 4, 2, 1, 1, 1],
  },
  {
    title: "Breathing",
    text: "One slow breath in, then one slow breath out. The strength barely changes, and it felt flat to my tester.",
    seconds: "10.3",
    levels: [27, 28, 30, 30, 31, 32, 33, 34, 34, 34, 34, 34, 34, 34, 34, 34, 34, 34, 34, 34, 34, 34, 34, 34, 34, 34, 34, 34, 34, 34, 34, 34, 35, 35, 35, 35, 35, 35, 35, 35, 35, 35, 35, 35, 36, 36, 36, 36, 36, 36, 37, 37, 37, 38, 38, 38, 38, 38, 39, 40, 40, 41, 41, 41, 0, 0, 42, 41, 40, 39, 38, 37, 36, 35, 35, 34, 34, 34, 34, 34, 34, 34, 33, 33, 33, 33, 33, 33, 33, 33, 33, 33, 33, 33, 33, 32, 32, 32, 32, 32, 32, 32, 32, 32, 32, 32, 31, 31, 31, 31, 31, 31, 31, 31, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 29, 29, 29, 29, 28, 28, 28, 27, 27, 27, 27, 27, 26, 26, 26, 25, 25, 24, 24, 23, 23, 23, 22, 22, 21, 20, 20, 20, 19, 18, 17, 17, 16, 16, 15, 13],
  },
];

function areaPath(levels: number[]) {
  const step = 320 / (levels.length - 1);
  const points = levels.map((v, i) => `L${(i * step).toFixed(1)} ${(72 - v * 0.7).toFixed(1)}`).join(" ");
  return `M0 72 ${points} L320 72 Z`;
}

export function HapticPatterns() {
  return (
    <figure style={{ margin: 0 }}>
      <div className="ctar-glance">
        {patterns.map((p) => (
          <div key={p.title}>
            <svg
              viewBox="0 0 320 73"
              role="img"
              aria-label={`${p.title}, vibration strength over ${p.seconds} seconds`}
              style={{ width: "100%", height: "auto", display: "block" }}
            >
              <path d={areaPath(p.levels)} fill="var(--accent)" />
              <line x1="0" y1="72.5" x2="320" y2="72.5" stroke="var(--border)" />
            </svg>
            <h3 style={{ marginTop: "12px" }}>
              {p.title}, {p.seconds} seconds
            </h3>
            <p>{p.text}</p>
          </div>
        ))}
      </div>
      <figcaption style={{ marginTop: "var(--spacing-element)", color: "var(--foreground-muted)", fontSize: "13px" }}>
        Drawn from the files I exported from Hapticlabs. Taller means stronger. Each graph has its own length of time.
      </figcaption>
    </figure>
  );
}
