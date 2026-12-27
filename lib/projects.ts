// Case studies shown on the Work page. The homepage shows the same list without the workOnly ones.
export type Project = {
  href: string;
  title: string;
  /** Short name for the page outline. */
  short: string;
  meta: string;
  description: string;
  tags: string[];
  image: string;
  alt: string;
  imagePosition?: string;
  /** Headline result, taken from the case study TL;DR. */
  result?: string;
  /** Shown on the Work page but not on the homepage. */
  workOnly?: boolean;
};

export const projects: Project[] = [
  {
    href: "/work/ctar-training",
    title: "The Adoption Gap: Why Older Adults Don’t Keep Training",
    short: "CTAR training",
    meta: "Lead researcher, master’s thesis · Sep 2022 – Jun 2024",
    description:
      "I designed a biofeedback game around a swallowing exercise and studied, with 30 adults aged 50+, what would make them keep training before any symptoms.",
    tags: ["Research design", "Clinician interviews", "Survey design", "PLS-SEM", "Interdisciplinary collaboration"],
    image: "/work/ctar/cover.jpg",
    alt: "An older woman eating a spoonful of food with a focused expression",
    imagePosition: "center 30%",
    result: "Enjoying the game wasn’t enough. Setup effort and a clinician’s advice also shaped whether people said they would continue. Presented at IEEE-ICASI 2025.",
  },
  {
    href: "/work/deskes",
    title: "Də'skəs Usability Study",
    short: "Də'skəs",
    meta: "UX Researcher · Jan 2026 – Mar 2026",
    description:
      "End-to-end usability evaluation of a mental wellness social platform for young people in Kenya.",
    tags: ["Usability testing", "Think-aloud", "SUS", "Cross-cultural research", "Severity rating"],
    image: "/work/deskes/cover.jpg",
    alt: "Də'skəs home page with activity feed and AI assistant, tested in the study",
    imagePosition: "left top",
    result: "Kenyan participants scored it higher than Seattle participants did, and none of them managed to post. The client confirmed our 20 findings would inform the next development cycle.",
  },
  {
    href: "/work/spendsense",
    title: "SpendSense: a budget you can recover from",
    short: "SpendSense",
    meta: "UX Researcher · 10 weeks, UW HCDE",
    description:
      "A budgeting app prototype for the moment after people overspend, shaped by 37 surveys and 9 interviews.",
    tags: ["Survey & interviews", "Synthesis", "Usability testing", "Rebalance flow design"],
    image: "/work/spendsense/hero.jpg",
    alt: "SpendSense app screens: goal setting, visual tracking, budget rebalance, and personalized support",
  },
  {
    href: "/work/pebble",
    title: "Pebble, a quiet way to ask for support",
    short: "Pebble",
    meta: "Interaction designer · Class project, UW HCDE, 2026",
    description:
      "A small object for patients at a clinic. They can squeeze it to feel calmer, or to call the person who came with them.",
    tags: ["Interaction design", "Sketching", "Haptic prototype", "Blind test", "Healthcare"],
    image: "/work/pebble/cover.jpg",
    alt: "A small tan pebble strapped into an open palm, with haptic, light, warmth and cooling levels shown below",
    result: "I tested it with one person, and they learned all the gestures from the instruction card. The critique showed me that calling and soothing were easy to mix up.",
    workOnly: true,
  },
];
