import { llmsIndex } from "@/lib/llms";
import { markdownPages, pageMarkdown, type MarkdownSlug } from "@/lib/markdown-pages";

export const dynamic = "force-static";

// The whole portfolio in one text file, to paste into or open with an AI assistant.
export function GET() {
  const pages = (Object.keys(markdownPages) as MarkdownSlug[]).map(pageMarkdown);
  return new Response([llmsIndex(), ...pages].join("\n\n---\n\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
