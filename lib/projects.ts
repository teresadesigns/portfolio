// Every project, in the order the site shows them. The homepage, the Work page, the case study
// tops and the plain text copies for AI tools all read from here.
export type Tone = "blue" | "yellow" | "peach" | "sky" | "lilac";

export type Project = {
  href: string;
  title: string;
  /** Short name for the page outline. */
  short: string;
  /** The project’s color. It is the same on the homepage and inside the case study. */
  tone: Tone;
  meta: string;
  description: string;
  /** One line that says who took part or what kind of project it is. */
  what: string;
  /** What Teresa did. */
  how: string;
  /** What came out of it, in one or two sentences. */
  line: string;
  tags: string[];
  /** Headline result for the plain text copies, taken from the case study. */
  result: string;
};

export const projects: Project[] = [
  {
    href: "/work/ctar-training",
    title: "The Adoption Gap: Why Older Adults Don’t Keep Training",
    short: "The Adoption Gap",
    tone: "blue",
    meta: "Lead researcher, master’s thesis · Sep 2022 – Jun 2024",
    description:
      "I designed a training game for a swallowing exercise. I tested it with 30 adults aged 50 and over to learn what would make them keep training before they have symptoms.",
    what: "Master’s thesis, 30 adults aged 50 and over",
    how: "I interviewed four speech therapists, designed a training game, and tested it with 30 adults.",
    line: "People liked the training game. But the setup was hard for some of them, and some wanted to wait until they really need it.",
    tags: ["Research design", "Clinician interviews", "Survey design", "PLS-SEM", "Interdisciplinary collaboration"],
    result: "People liked the game, but the setup was hard for some of them. Many said they would use it if a doctor or therapist recommended it. Presented at IEEE-ICASI 2025.",
  },
  {
    href: "/work/deskes",
    title: "A mental wellness platform for young people in Kenya",
    short: "Kenya wellness study",
    tone: "yellow",
    meta: "UX Researcher · Jan 2026 – Mar 2026",
    description:
      "A usability study of a mental wellness platform for young people in Kenya, from planning the study to the final report. The platform is called Də'skəs.",
    what: "Usability study, 9 people in Kenya and Seattle",
    how: "I designed the observation protocol. Our team ran the sessions and gave the client 20 findings.",
    line: "The people in Kenya gave it higher scores than the people in Seattle, but none of them could make a post.",
    tags: ["Usability testing", "Think-aloud", "SUS", "Cross-cultural research", "Severity rating"],
    result: "The people in Kenya gave it higher scores than the people in Seattle, but none of them could make a post. The client said they would use our 20 findings in the next development cycle.",
  },
  {
    href: "/work/spendsense",
    title: "SpendSense, a budget you can recover from",
    short: "SpendSense",
    tone: "peach",
    meta: "UX Researcher · 10 weeks, UW HCDE",
    description: "A budgeting app prototype that helps people after they overspend. We did 37 surveys and 9 interviews.",
    what: "Budgeting app, 37 surveys and 9 interviews",
    how: "I put the research together and designed the flow for the moment after people overspend.",
    line: "When people spend too much, the app first asks how they feel. Then it helps them move money and start again.",
    tags: ["Survey & interviews", "Synthesis", "Usability testing", "Rebalance flow design"],
    result: "When people go over budget, the app first asks how they feel. Then it helps them move money and start again.",
  },
  {
    href: "/work/pebble",
    title: "Pebble, a quiet way to ask for support",
    short: "Pebble",
    tone: "sky",
    meta: "Interaction designer · Class project, UW HCDE, 2026",
    description:
      "A small object for patients at a clinic. They can squeeze it to feel calmer, or to call the person who came with them.",
    what: "Interaction design for patients at a clinic",
    how: "I visited a hospital lobby, sketched ten ideas, made a prototype and tested it with one person.",
    line: "Patients squeeze it to feel calmer, or to call the person who came with them.",
    tags: ["Interaction design", "Sketching", "Haptic prototype", "Blind test", "Healthcare"],
    result: "I tested it with one person, and they learned all the gestures from the instruction card. The critique showed me that calling and soothing were easy to mix up.",
  },
  {
    href: "/work/notion",
    title: "Why people stop exploring Notion",
    short: "Notion study",
    tone: "lilac",
    meta: "UX researcher · Class project, UW HCDE, 2026",
    description:
      "A survey and three interviews about why people stay with the basic features. I used AI in almost every step and checked its work.",
    what: "Survey with 16 people, and 3 interviews",
    how: "I wrote the survey, did the interviews, and checked everything AI did for me.",
    line: "More years with Notion did not mean more features. In the interviews, people stopped when their setup felt good enough.",
    tags: ["Survey", "Interviews", "Thematic analysis", "Usability review", "AI workflow"],
    result: "More years with Notion did not mean more features. AI helped me see more patterns, but it also miscounted my survey and reported a problem that was not real.",
  },
];

export function project(href: string) {
  const p = projects.find((x) => x.href === href);
  if (!p) throw new Error(`No project at ${href}`);
  return p;
}
