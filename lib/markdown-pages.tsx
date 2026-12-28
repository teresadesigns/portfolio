import { siteUrl } from "@/lib/seo";
import { toMarkdown } from "@/lib/markdown";
import About from "@/app/about/page";
import Playground from "@/app/playground/page";
import Ctar from "@/app/work/ctar-training/page";
import Deskes from "@/app/work/deskes/page";
import SpendSense from "@/app/work/spendsense/page";
import Pebble from "@/app/work/pebble/page";
import NotionStudy from "@/app/work/notion/page";
import VoiceId from "@/app/writing/voice-id/page";

// Pages that have a Markdown copy. The key is the file name, the path is where it is served.
export const markdownPages = {
  "ctar-training": { path: "/work/ctar-training", render: () => <Ctar /> },
  deskes: { path: "/work/deskes", render: () => <Deskes /> },
  spendsense: { path: "/work/spendsense", render: () => <SpendSense /> },
  pebble: { path: "/work/pebble", render: () => <Pebble /> },
  notion: { path: "/work/notion", render: () => <NotionStudy /> },
  "voice-id": { path: "/writing/voice-id", render: () => <VoiceId /> },
  about: { path: "/about", render: () => <About /> },
  playground: { path: "/playground", render: () => <Playground /> },
};

export type MarkdownSlug = keyof typeof markdownPages;

export function pageMarkdown(slug: MarkdownSlug) {
  const page = markdownPages[slug];
  return `Source: ${siteUrl}${page.path}\nAuthor: Teresa Yeh\n\n${toMarkdown(page.render())}\n`;
}
