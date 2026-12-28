import { Children, isValidElement, type ReactNode } from "react";
import type { GalleryPiece } from "@/components/viewer";
import { siteUrl } from "@/lib/seo";

// Turns a page component into Markdown for AI tools, by walking the same React elements the site renders.
// There is no second copy of the text to keep up to date.

type Props = Record<string, unknown> & { children?: ReactNode };

const CLIENT = Symbol.for("react.client.reference");
const absolute = (url: string) => (url.startsWith("/") ? `${siteUrl}${url}` : url);
const tidy = (s: string) => s.replace(/[ \t\n]+/g, " ");
const block = (s: string) => (s.trim() ? `\n\n${s.trim()}\n\n` : "");

function kids(node: ReactNode): string {
  return Children.toArray(node).map(render).join("");
}

function render(node: ReactNode): string {
  if (typeof node === "string") return tidy(node);
  if (typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(render).join("");
  if (!isValidElement<Props>(node)) return "";

  const { type, props } = node;
  if (typeof type === "function" || typeof type === "object") {
    const ref = type as unknown as { $$typeof?: symbol };
    if (ref.$$typeof === CLIENT || typeof type === "object") {
      if (typeof props.href === "string") return link(props.href, kids(props.children));
      if (Array.isArray(props.pieces)) return pieces(props.pieces);
      return kids(props.children);
    }
    return render((type as (p: Props) => ReactNode)(props));
  }
  if (typeof type !== "string") return kids(props.children);

  // The page also hides these from screen readers.
  if (props["aria-hidden"]) return "";

  const inner = () => kids(props.children);
  switch (type) {
    case "script":
    case "style":
    case "nav":
    case "button":
      return "";
    case "svg":
      return typeof props["aria-label"] === "string" ? block(`[Graph: ${props["aria-label"]}]`) : "";
    case "h1":
      return block(`# ${inner().trim()}`);
    case "h2":
      return block(`## ${inner().trim()}`);
    case "h3":
      return block(`### ${inner().replace(/\s+/g, " ").trim()}`);
    case "br":
      return " ";
    case "strong":
    case "b":
      return inner().trim() ? ` **${inner().trim()}** ` : "";
    case "img":
      return typeof props.src === "string" ? block(`![${props.alt ?? ""}](${absolute(props.src)})`) : "";
    case "a":
      return typeof props.href === "string" ? link(props.href, inner()) : inner();
    case "li":
      // One line per item. A title inside it becomes bold, and a picture without a description is left out.
      return `\n- ${inner().replace(/!\[\]\([^)]*\)/g, "").replace(/\n#+ (.+)\n/g, "\n**$1.** ").replace(/\s+/g, " ").trim()}`;
    case "ul":
    case "ol":
      return block(inner());
    case "dt":
      return `\n- **${inner().replace(/\s+/g, " ").trim().replace(/([^.?!])$/, "$1:")}** `;
    case "dd":
      return inner().replace(/\s+/g, " ").trim();
    case "dl":
      return block(inner());
    case "small":
      return ` (${inner().trim()})`;
    case "blockquote":
      return block(inner().trim().split(/\n+/).map((l) => `> ${l.trim()}`).join("\n"));
    case "summary":
      return block(`**${inner().trim()}**`);
    case "span":
      return ` ${inner()} `;
    case "p":
    case "div":
    case "section":
    case "article":
    case "header":
    case "figure":
    case "figcaption":
    case "details":
      return block(inner());
    default:
      return inner();
  }
}

function link(href: string, text: string) {
  // A link inside the page goes nowhere in a text copy.
  if (href.startsWith("#")) return text;
  return `[${text.replace(/\s+/g, " ").trim()}](${absolute(href)})`;
}

function pieces(list: GalleryPiece[]) {
  return list
    .map((p) =>
      [`## ${p.title}`, p.caption, `![${p.alt}](${absolute(p.src)})`, ...(p.details ?? []), ...(p.more ?? []).map((m) => `![${m.alt}](${absolute(m.src)})`), p.link && link(p.link.href, p.link.label)]
        .filter(Boolean)
        .join("\n\n"),
    )
    .join("\n\n");
}

export function toMarkdown(page: ReactNode) {
  return render(page)
    .replace(/[ \t]+/g, " ")
    .replace(/ +([.,?!)])/g, "$1")
    .replace(/ *\n */g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}
