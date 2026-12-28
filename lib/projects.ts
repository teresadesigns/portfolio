// Every project, in the order the site shows them. The homepage, the Work page, the case study
// tops and the plain text copies for AI tools all read from here.
export type Tone = "blue" | "yellow" | "peach" | "sky" | "lilac";

export type Project = {
  href: string;
  title: string;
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
  /** Methods and topics, for search engines and the plain text copies. */
  tags: string[];
  /** The result on the Work page and in the plain text copies, taken from the case study. */
  result: string;
  /** The day the case study first went online. */
  published: string;
};

export const projects: Project[] = [
  {
    href: "/work/ctar-training",
    title: "The Adoption Gap: Why Enjoying a Training Game May Not Be Enough",
    tone: "blue",
    meta: "Lead researcher, master’s thesis · Sep 2022 – Jun 2024",
    description:
      "My master’s thesis. I tested a swallowing training game with 30 adults aged 50 and over. They liked it, but some wanted to wait until they really needed it.",
    what: "Lead researcher, master’s thesis on swallowing training with 30\u00a0adults",
    how: "I interviewed four speech therapists, designed a swallowing training game, and tested it with 30\u00a0adults.",
    line: "People liked the training game. But some of them said the setup was a problem, and some wanted to wait until they really needed it.",
    tags: ["Research design", "Therapist interviews", "Survey design", "PLS-SEM", "Interdisciplinary collaboration"],
    result: "People liked the game, but some of them said the setup was a problem. A common answer was that they would use it if a doctor or therapist recommended it. The paper was presented at IEEE‑ICASI 2025.",
    published: "2026-04-02",
  },
  {
    href: "/work/deskes",
    title: "Testing a mental wellness platform for young people in Kenya",
    tone: "yellow",
    meta: "UX researcher, client project · Jan 2026 – Mar 2026",
    description:
      "A usability study of a mental wellness platform with 9 people in Kenya and Seattle. The people in Kenya gave higher scores, but none of them could make a post.",
    what: "UX researcher, usability study with 9\u00a0people in Kenya and Seattle",
    how: "I designed the observation protocol. Our team of four ran the sessions and rated how serious each finding was.",
    line: "None of the 3\u00a0people in Kenya could make a post, but they gave the platform higher scores than the people in Seattle.",
    tags: ["Usability testing", "Think-aloud", "SUS", "Cross-cultural research", "Severity rating"],
    result: "None of the 3\u00a0people in Kenya could make a post, but they gave the platform higher scores than the people in Seattle. The client said they would use our 20 design considerations in the next development cycle.",
    published: "2026-04-02",
  },
  {
    href: "/work/spendsense",
    title: "SpendSense, a budget you can recover from",
    tone: "peach",
    meta: "UX researcher, team project · 10 weeks",
    description:
      "A budgeting app prototype for people early in their careers. We did a survey with 37 people and 9 interviews, then designed for the moment after people overspend.",
    what: "UX researcher for a budgeting app, survey with 37\u00a0people and 9\u00a0interviews",
    how: "I designed the survey and the interview script, put the findings together, and designed the flow that helps people after they overspend.",
    line: "When people overspend, the app asks how they feel, then helps them move money. After 3\u00a0people tested it, we cut the list of feelings from 9\u00a0to\u00a06.",
    tags: ["Survey & interviews", "Synthesis", "Usability testing", "Rebalance Budget flow"],
    result: "We made a budgeting app prototype. After 3\u00a0people tested it, we cut the list of feelings from 9\u00a0to\u00a06, and people can now skip the question about why they overspent.",
    published: "2026-12-15",
  },
  {
    href: "/work/pebble",
    title: "Pebble, a quiet way to ask for support",
    tone: "sky",
    meta: "Interaction designer, class project · Autumn 2026",
    description:
      "An interaction design project for patients at a clinic. They can squeeze a small object to feel calmer, or to call the person who came with them.",
    what: "Interaction designer, a small object for patients at a clinic",
    how: "I visited a hospital lobby, sketched ten ideas, designed the vibrations, and made a prototype of a small object that patients can squeeze.",
    line: "Patients can squeeze it to feel calmer, or to call the person who came with them. In the critique, my classmates said these two were easy to mix up.",
    tags: ["Interaction design", "Sketching", "Haptic prototype", "Prototype test", "Healthcare"],
    result: "I tested it with one person. They learned the gestures from a card, but they could not tell what two of the vibrations meant. The critique showed me that calling and soothing were easy to mix up.",
    published: "2026-12-26",
  },
  {
    href: "/work/notion",
    title: "Why people stop exploring Notion",
    tone: "lilac",
    meta: "UX researcher, class project · Apr 2026 – Jun 2026",
    description:
      "A survey with 16 people and 3 interviews about why people stop exploring Notion. I used AI in almost every step, and I checked where it helped and where it was wrong.",
    what: "UX researcher, survey with 16\u00a0people and 3\u00a0interviews",
    how: "I wrote the survey with help from Claude, did the interviews, and did my own analysis first, so I could judge the AI.",
    line: "More years with Notion did not mean more features. In the interviews, 2\u00a0of the 3\u00a0people stopped when their setup felt good enough.",
    tags: ["Survey", "Interviews", "Thematic analysis", "Usability review", "AI workflow"],
    result: "More years with Notion did not mean more features. AI helped me see more patterns, but it also miscounted my survey and reported a problem that was not real.",
    published: "2026-12-27",
  },
];

/** A title with a colon takes a new line after it, and “Training Game” stays together. */
export const titleLines = (title: string) => title.replace("Training Game", "Training\u00a0Game").split(/(?<=:) /);

export function project(href: string) {
  const p = projects.find((x) => x.href === href);
  if (!p) throw new Error(`No project at ${href}`);
  return p;
}
