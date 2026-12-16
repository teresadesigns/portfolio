import type { Metadata } from "next";
import { Container } from "@/components/container";
import { Gallery, type GalleryPiece } from "@/components/gallery";
import { PageHeader, Section } from "@/components/section";

export const metadata: Metadata = {
  title: "Playground",
  alternates: { canonical: "/playground" },
  description:
    "Visual design work by Teresa Yeh: illustration, packaging, key visuals, color planning, and interface design.",
};

const pieces: GalleryPiece[] = [
  {
    src: "/playground/pebble.jpg",
    alt: "A small tan pebble strapped into an open palm, with haptic, light, warmth and cooling levels shown below",
    title: "Pebble",
    caption:
      "A small object a patient squeezes at a clinic visit to quietly ask for comfort, through warmth, light or a soft pulse, without speaking up to staff. HCDE 536 Interaction Design.",
    details: [
      "Pebble was my final project for HCDE 536 Interaction Design. It is a system for patients at a hospital clinic visit to quietly ask for comfort, and for the person who came with them, by squeezing a small object in their hand.",
      "I started with a site visit to the UW Medical Center main lobby. Many patients came with family, and clinic moments felt exposed, so I moved the concept from waiting to support: calm first, then the person you came with.",
      "A squeeze turns on warmth, cooling, a breathing light or a soft pulse, with no screen and no sound. A longer hold calls the companion, and the nurse's screen shows the request. I built the prototype and ran a blind test with one participant, who learned every gesture from the instruction card alone and liked the soothing modes layered together.",
      "In critique, the soothing part worked, but the calling part needs fixes. Soothing and calling were too easy to mix up, and reviewers felt that a nurse seeing every call could hurt their trust in Pebble, so my next step is a physical switch between the two modes and letting patients pre-approve their companion.",
    ],
    link: { href: "https://claude.ai/artifact/KqA52z87WeXvnzywh7uk5E", label: "Try the interactive prototype" },
  },
  {
    src: "/playground/ruilong-illustrations.jpg",
    alt: "Fourteen flat illustrations of Ruilong landmarks, local characters, public art, and produce on a green background",
    title: "Travel to Ruilong",
    caption: "14 element illustrations for a printed tourist map, with Ruilong Dist. Office (Taiwan).",
    details: [
      "In a collaboration with the Ruilong District Office in Taiwan, I illustrated 14 elements for a printed tourist map: landmarks, local characters, public art and produce.",
      "The map background was fixed and I could not change it, and I had one week. I drew all 14 in one consistent style and tuned each one's color contrast and silhouette so it stayed recognizable at map scale.",
      "All 14 illustrations were accepted with no revision requests, and the map was printed for visitors.",
    ],
  },
  {
    src: "/playground/ugo-rice-packaging.jpg",
    alt: "Blue festival-dancer character illustration beside three rice pouches in green, orange, and blue",
    title: "Rice packaging for Ugo Town",
    caption: "Character illustration based on the Nishimonai Bon Odori dance, with a three-variety color system.",
    details: [
      "This was a cultural collaboration between Tatung University and Ugo Town in Akita, Japan. The goal was export rice packaging that introduces the town's heritage to singles and young working professionals overseas.",
      "I researched Nishimonai Bon Odori, Ugo's festival dance, and turned its signature poses into an original illustrated character. A flat modern style, sans serif type and a fresh palette speak to young overseas shoppers, and the colors also tell the three rice varieties (germ, brown and white) apart at a glance.",
      "I delivered a complete packaging proposal with the character and the three-variety color system. The proposal was not selected for production.",
    ],
  },
  {
    src: "/playground/key-visual-proposals.jpg",
    alt: "Four key visual directions for the exhibition Design: Behind the Scenes",
    title: "Design: Behind the Scenes",
    caption: "Key visual directions for CRE8's exhibition at the iF Taipei Design Salon.",
    details: [
      "At CRE8 Design, I worked on the key visual for the company's exhibition at the iF Taipei Design Salon, working from one creative brief within the company's identity guidelines.",
      "I proposed four visual directions. After a colleague's design was selected, I helped produce the final campaign by adapting it into one large-format canvas and two website banners.",
      "My proposals were not chosen, and the winning design taught me something I still use. It was built directly from the logo, so every touchpoint reinforced brand recognition.",
    ],
  },
  {
    src: "/playground/office-chair-colors.jpg",
    alt: "3D renderings of an office chair in three color directions labeled A, B, and C",
    title: "Office chair color planning",
    caption: "Three color directions and 3D renderings for a client's first lifestyle office chair, at CRE8.",
    details: [
      "This was a client project at CRE8 Design. The client, known for gaming chairs, was launching its first lifestyle office chair and needed a color plan that fit the product, the brand and a new target market.",
      "I developed the color planning and produced the 3D renderings in KeyShot. I made three directions, each answering a different business question: black and yellow for brand heritage, black and blue as the market-safe option, and beige-brown to explore lifestyle trends.",
      "The client selected one direction and moved it into production.",
    ],
  },
  {
    src: "/playground/rhythm-app.jpg",
    alt: "Phone screen of the Rhythm app showing a recovery-load line chart against a personal baseline",
    title: "Rhythm",
    caption: "Hackathon prototype turning wearable data into an energy forecast readable in seconds.",
    details: [
      "Rhythm is a hackathon prototype that turns wearable data into an energy forecast, predicting energy dips a few days ahead. The challenge was making those predictions readable in seconds for busy women, without a wall of numbers.",
      "I was one of two product designers on a four-person team with a PM and an ML engineer. I pair-designed most screens and owned the interaction flow and visual system: typography, color logic and data visualization.",
      "Instead of raw numbers, the app shows a line chart against a personal baseline, with color as the urgency signal. We shipped a working, deployed prototype within the hackathon, using Figma Make to iterate quickly.",
    ],
    link: { href: "https://my-rythm.vercel.app", label: "Try the live prototype" },
  },
  {
    src: "/playground/chinatown-hacks-poster.jpg",
    alt: "Chinatown Hacks 2025 poster with a street photo of Chinatown lanterns and bold yellow title",
    title: "Chinatown Hacks 2025",
    caption: "Event poster for a high school programming competition in San Francisco.",
    details: [
      "I designed the event poster for Chinatown Hacks 2025, a high school programming competition in San Francisco.",
    ],
  },
  {
    src: "/playground/pm-concept-map.jpg",
    alt: "Concept map titled What I learned about product management, with blue nodes grouped into strategy, people, delivery, and requirements",
    title: "What I learned about product management",
    caption: "Concept map for HCDE 531, Autumn 2026.",
    details: [
      "I made this concept map for HCDE 531 to organize what I learned about product management. It groups the ideas into strategy, people, delivery and requirements.",
    ],
  },
];

export default function PlaygroundPage() {
  return (
    <Container size="wide" padded>
      <PageHeader
        title="Playground"
        lede="Visual work outside of research: illustration, packaging, key visuals, and interfaces. Click a piece to read more."
      />
      <Section label="Selected pieces" num="01">
        <Gallery pieces={pieces} />
      </Section>
    </Container>
  );
}
