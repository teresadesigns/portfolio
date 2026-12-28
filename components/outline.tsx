"use client";

import { useEffect, useLayoutEffect, useState, type MouseEvent } from "react";
import { usePathname } from "next/navigation";

type Item = { id: string; text: string };

// Pictures above a part can still load and push it down, so the jump is corrected once.
function jumpTo(e: MouseEvent, id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  e.preventDefault();
  history.replaceState(null, "", `#${id}`);
  el.scrollIntoView({ behavior: "instant" });
  // The keyboard and a screen reader go on from the part, and the outline closes.
  el.tabIndex = -1;
  el.focus({ preventScroll: true });
  window.setTimeout(() => el.scrollIntoView({ behavior: "instant" }), 350);
}

/**
 * The outline on the left edge, one short line for each part of the page. The names open on hover or
 * keyboard focus. Every part that has an id and a data-toc name is in it.
 */
export function Outline() {
  const pathname = usePathname();
  const [items, setItems] = useState<Item[]>([]);
  const [active, setActive] = useState("");
  const [shown, setShown] = useState(false);

  // Next keeps a small scroll when it opens a page, and then the top bar is cut.
  useLayoutEffect(() => { if (window.scrollY < 100) window.scrollTo(0, 0); }, [pathname]);

  useEffect(() => {
    const parts = Array.from(document.querySelectorAll<HTMLElement>("main [data-toc][id]"));

    const onScroll = () => {
      const top = (el: Element) => el.getBoundingClientRect().top;
      // The last part is often too short to reach the top of the screen.
      const atEnd = innerHeight + scrollY >= document.documentElement.scrollHeight - 2;
      setActive((atEnd ? parts.at(-1) : (parts.findLast((el) => top(el) <= 140) ?? parts[0]))?.id ?? "");
      // Only between the colored top and the next project or the blue end of the homepage, so the lines never sit on a dark color.
      const end = document.querySelector(".end, .hello");
      setShown(parts.length > 1 && top(parts[0]) <= innerHeight * 0.45 && (!end || top(end) > innerHeight * 0.65));
    };
    const frame = requestAnimationFrame(() => {
      setItems(parts.map((el) => ({ id: el.id, text: el.dataset.toc ?? "" })));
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
    <nav className="toc" aria-label="On this page" data-shown={shown || undefined}>
      <ul>
        {items.map((it) => (
          <li key={it.id}>
            {/* The name is hidden until the outline opens, so a screen reader gets it from the label. */}
            <a href={`#${it.id}`} aria-label={it.text} onClick={(e) => jumpTo(e, it.id)} aria-current={it.id === active || undefined}>
              <i aria-hidden="true" />
              <span>{it.text}</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
