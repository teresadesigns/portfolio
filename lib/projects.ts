// Case studies shown on the homepage and the Work page. Keep the two in sync by editing here.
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
};

export const projects: Project[] = [
  {
    href: "/work/ctar-training",
    title: "The Adoption Gap: Why Older Adults Don't Keep Training",
    short: "CTAR training",
    meta: "Lead researcher, master's thesis · Sep 2022 – Jun 2024",
    description:
      "I built a biofeedback game around a chin-resistance swallowing exercise and studied, with 30 adults aged 50+, what would make them keep training before any symptoms.",
    tags: ["Research design", "Clinician interviews", "Survey design", "PLS-SEM", "Interdisciplinary collaboration"],
    image: "/work/ctar/cover.jpg",
    alt: "An older woman eating a spoonful of food with a focused expression",
    imagePosition: "center 30%",
    result: "Intrinsic motivation drove flow most strongly, but interviews showed setup effort and a clinician's advice shaped whether people would continue. Presented at IEEE-ICASI 2025.",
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
    imagePosition: "top",
    result: "SUS 77.78 and 20 severity-rated findings; the client confirmed they would inform the platform's next development cycle.",
  },
  {
    href: "/work/spendsense",
    title: "SpendSense: a budget you can recover from",
    short: "SpendSense",
    meta: "UX Researcher · 10 weeks, UW HCDE",
    description:
      "A budgeting app that helps early-career professionals rebalance after overspending, without guilt.",
    tags: ["Survey & interviews", "Synthesis", "Usability testing", "Rebalance flow design"],
    image: "/work/spendsense/hero.jpg",
    alt: "SpendSense app screens: goal setting, visual tracking, budget rebalance, and personalized support",
  },
];
