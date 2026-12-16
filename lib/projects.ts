// Case studies shown on the homepage and the Work page. Keep the two in sync by editing here.
export type Project = {
  href: string;
  title: string;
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
    meta: "Lead UX Researcher · Sep 2022 – Jun 2024",
    description:
      "Investigating how flow-informed interaction design influences engagement and continuous intention to use in preventive swallowing training.",
    tags: ["Research design", "Moderated user testing", "SEM analysis", "Contextual observation", "Interdisciplinary collaboration"],
    image: "/work/ctar/cover.jpg",
    alt: "An older woman eating a spoonful of food with a focused expression",
    imagePosition: "center 30%",
    result: "Intrinsic motivation, not self-efficacy, predicted intention for long-term use. Presented at IEEE-ICASI 2025.",
  },
  {
    href: "/work/deskes",
    title: "Də'skəs Usability Study",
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
    meta: "UX Researcher · 10 weeks, UW HCDE",
    description:
      "A budgeting app that helps early-career professionals rebalance after overspending, without guilt.",
    tags: ["Survey & interviews", "Synthesis", "Usability testing", "Rebalance flow design"],
    image: "/work/spendsense/hero.jpg",
    alt: "SpendSense app screens: goal setting, visual tracking, budget rebalance, and personalized support",
  },
];
