import { pageMetadata } from "@/lib/seo";
import { Container } from "@/components/container";
import { Gallery, type GalleryPiece } from "@/components/gallery";
import { PageHeader } from "@/components/section";

export const metadata = pageMetadata({
  path: "/playground",
  markdown: true,
  title: "Playground",
  description:
    "Visual design work by Teresa Yeh, with illustrations, packaging, posters, color planning and interface design.",
});

// Two to a row. The rows are as wide as the page and no picture is cropped.
const pieces: GalleryPiece[] = [
  {
    src: "/playground/motive.jpg",
    size: [1190, 845],
    alt: "A white rounded trainer with a dark screen that shows an exercise and 8 of 15, with two hand controllers in front",
    title: "motive",
    caption: "An exercise trainer for older adults who are losing muscle and want to train at home.",
    details: [
      "In our research we read that about 1 in 10 older adults in Taiwan has sarcopenia, which means they lose muscle. Rehab can feel boring and painful, and the clinic can be hard to get to. At home, people don’t know which exercise is right for them.",
      "motive has a main screen, a hand controller, an ankle band and a wristband. The white figure on the screen shows the right movement, and the yellow figure shows yours, so you can correct it right away. The hand controller also measures grip strength, so you can see your progress.",
      "Family can follow along on their phones and exercise together. We wanted rehab to feel warm and fun, so people can build a habit.",
    ],
  },
  {
    src: "/playground/rapio.jpg",
    size: [1157, 845],
    alt: "Rapio, a white pill dispenser with a small radio and tubes of pills on a counter",
    title: "Rapio",
    caption: "A pill dispenser with a radio, to help older adults take the right pills at the right time.",
    details: [
      "When it is time to take pills, a light turns on, a voice reminds you, and a drawer opens with the right pills in it.",
      "Many older people already carry a radio, so the part you take outside is also a radio. You tell Rapio when you will go out, and it puts the pills inside for you.",
      "You can record how you feel every day. Family can listen, and a pharmacist can use it when they prepare the next pills. This is a concept for health supplements, and it is not for prescription medicine.",
    ],
  },
  {
    src: "/playground/pebble.jpg",
    size: [1094, 778],
    alt: "A small tan pebble strapped into an open palm, with haptic, light, warmth and cooling levels shown below",
    title: "Pebble",
    caption:
      "A small object for patients at a clinic. They can squeeze it to feel calmer, or to call the person who came with them. HCDE 536 Interaction Design.",
    details: [
      "Pebble was my final project for HCDE 536 Interaction Design. It is for patients at a hospital clinic. They can squeeze a small object in their hand to ask for comfort, or to call the person who came with them.",
      "First I visited the main lobby of UW Medical Center. Many patients came with their family, and the clinic did not feel very private. At first my idea was about waiting. After the visit, I changed it to help patients feel calm and reach the person they came with.",
      "When people squeeze it, it gives warmth, cooling, a breathing light or a soft pulse. There is no screen and no sound. If they hold it longer, it calls their companion. I designed the vibration patterns in Hapticlabs, built the prototype and did a blind test with one person. They learned all the gestures from the instruction card, and they liked using the soothing modes together.",
      "In the critique, people liked the soothing part, but the calling part had problems. It was easy to mix them up. People also felt that patients may not trust Pebble if a nurse can see every call. So now patients approve their companion at check-in, and the call goes straight to them. Next, I want to add a physical switch between the two modes.",
    ],
    link: { href: "https://claude.ai/artifact/KqA52z87WeXvnzywh7uk5E", label: "Try the interactive prototype" },
    caseStudy: "/work/pebble",
  },
  {
    src: "/playground/ruilong-illustrations.jpg",
    size: [1605, 1800],
    alt: "Fourteen flat illustrations of Ruilong landmarks, local characters, public art, and produce on a green background",
    title: "Travel to Ruilong",
    caption: "14 illustrations for a printed tourist map, with Ruilong District Office in Taiwan.",
    details: [
      "I worked with the Ruilong District Office in Taiwan and drew 14 illustrations for a printed tourist map. They show landmarks, local characters, public art and produce.",
      "I could not change the map background, and I had one week. I drew all 14 in the same style. I also adjusted the colors and shapes, so people can recognize them when they are small on the map.",
      "They accepted all 14 illustrations and did not ask for changes. The map was printed for visitors.",
    ],
  },
  {
    src: "/playground/ugo-rice-packaging.jpg",
    size: [1800, 1050],
    alt: "Blue festival-dancer character illustration beside three rice pouches in green, orange, and blue",
    title: "Rice packaging for Ugo Town",
    caption: "A character based on the Nishimonai Bon Odori dance, with colors for three kinds of rice.",
    details: [
      "This was a project between Tatung University and Ugo Town in Akita, Japan. They wanted rice packaging for other countries, to introduce the town to single people and young workers.",
      "I studied Nishimonai Bon Odori, the festival dance in Ugo, and drew a character from its poses. I used a flat style, simple type and fresh colors for young people. The colors also show the three kinds of rice, which are germ, brown and white.",
      "I finished the full packaging proposal. It was not chosen for production.",
    ],
  },
  {
    src: "/playground/key-visual-proposals.jpg",
    size: [1800, 1545],
    alt: "Four key visual directions for the exhibition Design: Behind the Scenes",
    title: "Design: Behind the Scenes",
    caption: "Key visual ideas for the CRE8 exhibition at the iF Taipei Design Salon.",
    details: [
      "At CRE8 Design, I worked on the key visual for our exhibition at the iF Taipei Design Salon. I followed one brief and the company’s brand guidelines.",
      "I made four ideas. The company chose a colleague’s design, and I helped make the final files, which were one large canvas and two website banners.",
      "My ideas were not chosen, but I learned from the final design. It was made from the logo, so people could recognize the brand everywhere.",
    ],
  },
  {
    src: "/playground/office-chair-colors.jpg",
    size: [1800, 1005],
    alt: "3D renderings of an office chair in three color directions labeled A, B, and C",
    title: "Office chair color planning",
    caption: "Three color directions and 3D renderings for a client’s first lifestyle office chair, at CRE8.",
    details: [
      "This was a client project at CRE8 Design. The client is known for gaming chairs, and this was their first lifestyle office chair. They needed colors that fit the product, the brand and new customers.",
      "I planned the colors and made the 3D renderings in KeyShot. I made three versions. Black and yellow is close to the brand. Black and blue is safe for the market. Beige and brown follows lifestyle trends.",
      "The client chose one version and produced it.",
    ],
  },
  {
    src: "/playground/chinatown-hacks-poster.jpg",
    size: [920, 1200],
    alt: "Chinatown Hacks 2025 poster with a street photo of Chinatown lanterns and bold yellow title",
    title: "Chinatown Hacks 2025",
    caption: "Event poster for a high school programming competition in San Francisco.",
    details: [
      "I designed the event poster for Chinatown Hacks 2025, a high school programming competition in San Francisco.",
    ],
  },
  {
    src: "/playground/rhythm-app.jpg",
    size: [1800, 1222],
    alt: "Phone screen of the Rhythm app showing a recovery-load line chart against a personal baseline",
    title: "Rhythm",
    caption: "A hackathon prototype that uses wearable data to show your energy for the next few days.",
    details: [
      "Rhythm is a hackathon prototype. It uses wearable data to predict when your energy will be low in the next few days. It is for busy women, so it needs to be quick to read without too many numbers.",
      "We had four people, a PM, an ML engineer and two product designers. I was one of the designers. We designed most screens together, and I was responsible for the interaction flow, type, colors and charts.",
      "The app shows a line chart and compares it with your normal level. The color shows how urgent it is. We used Figma Make to work fast, and we finished a working prototype online during the hackathon.",
    ],
    link: { href: "https://my-rythm.vercel.app", label: "Try the live prototype" },
  },
  {
    src: "/playground/pm-concept-map.jpg",
    size: [1800, 1442],
    alt: "Concept map titled What I learned about product management, with blue nodes grouped into strategy, people, delivery, and requirements",
    title: "What I learned about product management",
    caption: "Concept map for HCDE 531, Autumn 2026.",
    details: [
      "I made this concept map for HCDE 531 to organize what I learned about product management. I put the ideas into four groups, which are strategy, people, delivery and requirements.",
    ],
  },
];

export default function PlaygroundPage() {
  return (
    <Container size="wide" padded>
      <PageHeader title="Playground" lede="This is my visual work outside of research. You can click a piece to read more." />
      <Gallery pieces={pieces} />
    </Container>
  );
}
