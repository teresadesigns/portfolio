"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

type Item = { id: string; text: string };

function slugify(text: string) {
  return text
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

// Short names for the outline, so long section titles fit when it opens.
const SHORT: Record<string, string> = {
  "What I assumed going in": "My assumptions",
  "What I built, and who built what": "What I built",
  "How I studied it": "Method",
  "What the model showed": "The model",
  "What participants told me": "What participants said",
  "How the research changed my thinking": "What changed",
  "Outcomes and recognition": "Outcomes",
  "Limitations and next steps": "Limitations",
  "How we studied it": "Method",
  "When ratings and behavior disagreed": "Ratings vs. behavior",
  "Outcome and next steps": "Outcome",
  "Build-ready handoff": "Handoff",
  "How we'd measure success": "Success metrics",
  "Values & mindset": "Values",
  "Skills & expertise": "Skills",
};

function shorten(text: string) {
  const t = text.trim();
  if (SHORT[t]) return SHORT[t];
  // Otherwise keep the part before a colon, and cap the length.
  const head = t.split(":")[0].trim();
  return head.length > 28 ? head.slice(0, 26).trimEnd() + "…" : head;
}

// Outline on the left edge of a page: a column of short lines, one per
// section. Hover (or keyboard focus) opens the list of section titles; click
// jumps to that section. The section being read is shown in blue.
// Jump straight to the section, then correct once lazy images above it have
// loaded and shifted the layout.
function jumpTo(e: React.MouseEvent, id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  e.preventDefault();
  history.replaceState(null, "", `#${id}`);
  el.scrollIntoView({ behavior: "instant", block: "start" });
  window.setTimeout(() => el.scrollIntoView({ behavior: "instant", block: "start" }), 350);
}

export function CaseStudyToc() {
  const pathname = usePathname();
  const [items, setItems] = useState<Item[]>([]);
  const [active, setActive] = useState<string>("");

  useEffect(() => {
    // Sections that name themselves with data-toc (home, about, reading…),
    // otherwise the case study's h2 headings.
    const tagged = Array.from(document.querySelectorAll<HTMLElement>("main [data-toc]"));
    const headings = tagged.length ? tagged : Array.from(document.querySelectorAll<HTMLElement>("article h2"));
    const found = headings.map((h) => {
      const text = h.dataset.toc || h.textContent || "";
      if (!h.id) h.id = slugify(text);
      h.style.scrollMarginTop = "96px";
      return { id: h.id, text: shorten(text) };
    });

    const onScroll = () => {
      let current = found[0]?.id ?? "";
      for (const h of headings) {
        if (h.getBoundingClientRect().top <= 140) current = h.id;
      }
      setActive(current);
    };
    const frame = requestAnimationFrame(() => {
      setItems(found);
      onScroll();
    });
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, [pathname]);

  if (items.length < 2) return null;

  return (
    <nav className="cs-toc" aria-label="On this page">
      <ul>
        {items.map((it) => (
          <li key={it.id} className={it.id === active ? "active" : undefined}>
            <a href={`#${it.id}`} onClick={(e) => jumpTo(e, it.id)}>
              <span className="cs-toc-line" aria-hidden="true" />
              <span className="cs-toc-text">{it.text}</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
