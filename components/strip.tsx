import Link from "next/link";

type Item = { says: string; pic?: { src: string; width: number; alt: string } };

// What Teresa does, in small. Every line is also on the About page or in a project.
const items: Item[] = [
  { says: "Hello from Seattle :)" },
  { says: "I’m Teresa.", pic: { src: "/strip/teresa.webp", width: 264, alt: "Teresa smiling in front of palm trees" } },
  { says: "I studied industrial design in Taiwan." },
  { says: "I sketch my ideas by hand.", pic: { src: "/strip/sketch.webp", width: 359, alt: "Blue and yellow pen sketches of Pebble" } },
  { says: "I spent time in a hospital lobby to see how people wait.", pic: { src: "/strip/story.webp", width: 376, alt: "Three small drawn people, a nurse, a patient and a companion" } },
  { says: "I turned a knitted sock into a prototype.", pic: { src: "/strip/sock.webp", width: 359, alt: "A hand squeezing a colorful knitted sock with a wire" } },
  { says: "I interviewed four speech therapists." },
  { says: "I sort what people tell me on sticky notes.", pic: { src: "/strip/notes.webp", width: 301, alt: "Yellow and pink sticky notes from interviews" } },
  { says: "I drew 14 pictures for a tourist map.", pic: { src: "/strip/map.webp", width: 348, alt: "A drawn deer on green grass" } },
  { says: "Now I study at the University of Washington." },
];

/**
 * The dark strip between the opening and the projects. It runs like the news at the bottom of a TV, stops under
 * the mouse, and opens About. The second copy only fills the loop.
 */
export function Strip() {
  return (
    <Link href="/about" className="strip" aria-label="About Teresa">
      {[false, true].map((copy) => (
        <span key={String(copy)} className="strip-run" aria-hidden={copy || undefined}>
          {items.map(({ says, pic }) => (
            <span key={says} className="strip-item">
              {pic && <img src={pic.src} width={pic.width} height={264} alt={copy ? "" : pic.alt} />}
              {says}
            </span>
          ))}
        </span>
      ))}
    </Link>
  );
}
