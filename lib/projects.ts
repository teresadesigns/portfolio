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
  /** For search engines. */
  topics: string[];
  /** The day the case study first went online. */
  published: string;
};

export const projects: Project[] = [
  {
    href: "/work/ctar-training",
    title: "The Adoption Gap: Why Older Adults Don’t Keep Training",
    short: "The Adoption Gap",
    tone: "blue",
    meta: "Lead researcher, master’s thesis · Sep 2022 – Jun 2024",
    description:
      "My master’s thesis on swallowing exercise for older adults. I designed a training game and tested it with 30 adults aged 50 and over.",
    what: "Master’s thesis, 30\u00a0adults aged 50 and over",
    how: "I interviewed four speech therapists, designed a training game, and tested it with 30\u00a0adults.",
    line: "People liked the training game. But the setup was hard for some of them, and some wanted to wait until they really need it.",
    tags: ["Research design", "Clinician interviews", "Survey design", "PLS-SEM", "Interdisciplinary collaboration"],
    result: "People liked the game, but the setup was hard for some of them. A common answer was that they would use it if a doctor or therapist recommended it. Presented at IEEE-ICASI 2025.",
    topics: ["Dysphagia", "Chin Tuck Against Resistance", "Healthy aging", "Biofeedback games", "Technology adoption"],
    published: "2026-04-02",
  },
  {
    href: "/work/deskes",
    title: "Testing a mental wellness platform for young people in Kenya",
    short: "Kenya wellness study",
    tone: "yellow",
    meta: "UX researcher, client project · Jan 2026 – Mar 2026",
    description:
      "A usability study of a mental wellness platform with 9 people in Kenya and Seattle. The people in Kenya gave higher scores, but none of them could make a post.",
    what: "Usability study, 9\u00a0people in Kenya and Seattle",
    how: "I designed the observation protocol. Our team ran the sessions and gave the client 20\u00a0findings.",
    line: "The people in Kenya gave it higher scores than the people in Seattle, but none of them could make a post.",
    tags: ["Usability testing", "Think-aloud", "SUS", "Cross-cultural research", "Severity rating"],
    result: "The people in Kenya gave it higher scores than the people in Seattle, but none of them could make a post. The client said they would use our 20\u00a0findings in the next development cycle.",
    topics: ["Usability testing", "Mental health", "Cross-cultural research", "AI assistants", "System Usability Scale"],
    published: "2026-04-02",
  },
  {
    href: "/work/spendsense",
    title: "SpendSense, a budget you can recover from",
    short: "SpendSense",
    tone: "peach",
    meta: "UX researcher, team project · 10 weeks",
    description:
      "A budgeting app prototype for people early in their careers. We did 37 surveys and 9 interviews to learn what helps people after they overspend.",
    what: "Budgeting app, 37\u00a0surveys and 9\u00a0interviews",
    how: "I designed the survey and the interview script, put the findings together, and designed the flow for the moment after people overspend.",
    line: "The app asks how people feel, then helps them move money. After 3\u00a0people tested it, we cut the feelings from 9 to 6 and let people skip the reason.",
    tags: ["Survey & interviews", "Synthesis", "Usability testing", "Rebalance flow design"],
    result: "All 3\u00a0people who tested it preferred AI over friends and family as their support buddy. After the test, we cut the feelings from 9 to 6 and let people skip the reason.",
    topics: ["Personal finance", "Behavior change", "User interviews", "Survey research", "Mobile app design"],
    published: "2026-12-15",
  },
  {
    href: "/work/pebble",
    title: "Pebble, a quiet way to ask for support",
    short: "Pebble",
    tone: "sky",
    meta: "Interaction designer, class project · Autumn 2026",
    description:
      "An interaction design project for patients at a clinic. They can squeeze a small object to feel calmer, or to call the person who came with them.",
    what: "A small object to squeeze, for patients at a clinic",
    how: "I visited a hospital lobby, sketched ten ideas, made a prototype and tested it with one person.",
    line: "One person learned the gestures from a card. In the critique, my classmates said calling and soothing were easy to mix up.",
    tags: ["Interaction design", "Sketching", "Haptic prototype", "Blind test", "Healthcare"],
    result: "I tested it with one person, and they learned all the gestures from the instruction card. The critique showed me that calling and soothing were easy to mix up.",
    topics: ["Interaction design", "Haptics", "Patient experience", "Healthcare"],
    published: "2026-12-26",
  },
  {
    href: "/work/notion",
    title: "Why people stop exploring Notion",
    short: "Notion study",
    tone: "lilac",
    meta: "UX researcher, class project · Apr 2026 – Jun 2026",
    description:
      "A UX research project with a survey and three interviews. I used AI in almost every step, and I checked where it helped and where it was wrong.",
    what: "Survey with 16\u00a0people, and 3\u00a0interviews",
    how: "I wrote the survey, did the interviews, and did my own analysis first, so I could judge the AI.",
    line: "More years with Notion did not mean more features. In the interviews, people stopped when their setup felt good enough.",
    tags: ["Survey", "Interviews", "Thematic analysis", "Usability review", "AI workflow"],
    result: "More years with Notion did not mean more features. AI helped me see more patterns, but it also miscounted my survey and reported a problem that was not real.",
    topics: ["UX research", "Survey design", "User interviews", "Thematic analysis", "AI in user research"],
    published: "2026-12-27",
  },
];

export function project(href: string) {
  const p = projects.find((x) => x.href === href);
  if (!p) throw new Error(`No project at ${href}`);
  return p;
}
