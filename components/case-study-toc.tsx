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
  const [shown, setShown] = useState(false);

  useEffect(() => {
    // Sections that name themselves with data-toc (home, about, reading…),
    // otherwise the case study’s h2 headings.
    const tagged = Array.from(document.querySelectorAll<HTMLElement>("main [data-toc]"));
    const headings = tagged.length ? tagged : Array.from(document.querySelectorAll<HTMLElement>("article h2"));
    const found = headings.map((h) => {
      const text = (h.dataset.toc || h.textContent || "").trim();
      if (!h.id) h.id = slugify(text);
      h.style.scrollMarginTop = "96px";
      return { id: h.id, text };
    });

    const onScroll = () => {
      let current = found[0]?.id ?? "";
      for (const h of headings) {
        if (h.getBoundingClientRect().top <= 140) current = h.id;
      }
      setActive(current);
      // Only between the colored top and the next project, so the lines don’t sit on a color.
      const middle = window.innerHeight * 0.45;
      const end = document.querySelector(".end-nav")?.getBoundingClientRect().top ?? Infinity;
      setShown((headings[0]?.getBoundingClientRect().top ?? 0) <= middle && end > window.innerHeight * 0.65);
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
    <nav className="cs-toc" aria-label="On this page" data-shown={shown || undefined}>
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
