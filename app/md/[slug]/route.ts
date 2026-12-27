import { markdownPages, pageMarkdown, type MarkdownSlug } from "@/lib/markdown-pages";
import { siteUrl } from "@/lib/seo";

// Served at the page address plus .md, for example /work/pebble.md (see rewrites in next.config.ts).
export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(markdownPages).map((slug) => ({ slug }));
}

export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const slug = (await params).slug as MarkdownSlug;
  return new Response(pageMarkdown(slug), {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      // Search engines should rank the real page, not this copy.
      Link: `<${siteUrl}${markdownPages[slug].path}>; rel="canonical"`,
    },
  });
}
