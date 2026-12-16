import type { Metadata } from "next";
import { Container } from "@/components/container";

export const metadata: Metadata = {
  title: "Playground",
  description:
    "Visual design work by Teresa Yeh: illustration, packaging, key visuals, color planning, and interface design.",
};

type Piece = {
  src: string;
  alt: string;
  title: string;
  caption: string;
};

const pieces: Piece[] = [
  {
    src: "/playground/pebble-storyboard.jpg",
    alt: "Sketch of a patient in a clinic waiting room squeezing a small warm pebble in her hand",
    title: "Pebble",
    caption:
      "A small object a patient squeezes at a clinic visit to quietly ask for comfort, through warmth, light or a soft pulse, without speaking up to staff. HCDE 536 Interaction Design.",
  },
  {
    src: "/playground/pebble-panel.jpg",
    alt: "Interface panel of the pebble strapped into a palm, with haptic, light and warmth levels",
    title: "Pebble: comfort controls",
    caption: "About 7 × 5 × 2 cm and strapped into the palm, mixing haptic, light and warmth feedback.",
  },
  {
    src: "/playground/ruilong-illustrations.jpg",
    alt: "Fourteen flat illustrations of Ruilong landmarks, local characters, public art, and produce on a green background",
    title: "Travel to Ruilong",
    caption: "14 element illustrations for a printed tourist map, with Ruilong Dist. Office (Taiwan).",
  },
  {
    src: "/playground/ugo-rice-packaging.jpg",
    alt: "Blue festival-dancer character illustration beside three rice pouches in green, orange, and blue",
    title: "Rice packaging for Ugo Town",
    caption: "Character illustration based on the Nishimonai Bon Odori dance, with a three-variety color system.",
  },
  {
    src: "/playground/key-visual-proposals.jpg",
    alt: "Four key visual directions for the exhibition Design: Behind the Scenes",
    title: "Design: Behind the Scenes",
    caption: "Key visual directions for CRE8's exhibition at the iF Taipei Design Salon.",
  },
  {
    src: "/playground/office-chair-colors.jpg",
    alt: "3D renderings of an office chair in three color directions labeled A, B, and C",
    title: "Office chair color planning",
    caption: "Three color directions and 3D renderings for a client's first lifestyle office chair, at CRE8.",
  },
  {
    src: "/playground/rhythm-app.jpg",
    alt: "Phone screen of the Rhythm app showing a recovery-load line chart against a personal baseline",
    title: "Rhythm",
    caption: "Hackathon prototype turning wearable data into an energy forecast readable in seconds.",
  },
  {
    src: "/playground/chinatown-hacks-poster.jpg",
    alt: "Chinatown Hacks 2025 poster with a street photo of Chinatown lanterns and bold yellow title",
    title: "Chinatown Hacks 2025",
    caption: "Event poster for a high school programming competition in San Francisco.",
  },
  {
    src: "/playground/pm-concept-map.jpg",
    alt: "Concept map titled What I learned about product management, with blue nodes grouped into strategy, people, delivery, and requirements",
    title: "What I learned about product management",
    caption: "Concept map for HCDE 531, Autumn 2026.",
  },
];

export default function PlaygroundPage() {
  return (
    <>
      <section>
        <Container>
          <h1>Playground</h1>
          <p style={{ marginTop: "var(--spacing-inline)", color: "var(--foreground-muted)" }}>
            Visual work outside of research: illustration, packaging, key visuals, and interfaces.
          </p>
        </Container>
      </section>

      <section>
        <Container size="wide">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 300px), 1fr))",
              gap: "var(--spacing-block) var(--spacing-element)",
            }}
          >
            {pieces.map((piece) => (
              <figure key={piece.src} style={{ margin: 0 }}>
                <a href={piece.src} target="_blank" rel="noopener noreferrer" style={{ display: "block" }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={piece.src}
                    alt={piece.alt}
                    loading="lazy"
                    style={{
                      width: "100%",
                      aspectRatio: "4 / 3",
                      objectFit: "cover",
                      objectPosition: "top",
                      display: "block",
                      borderRadius: "4px",
                      border: "1px solid var(--border)",
                    }}
                  />
                </a>
                <figcaption style={{ marginTop: "var(--spacing-inline)" }}>
                  <p style={{ fontWeight: 600 }}>{piece.title}</p>
                  <p style={{ marginTop: "0.25rem", color: "var(--foreground-muted)", lineHeight: 1.6 }}>
                    {piece.caption}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
