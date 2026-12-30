"use client";

import { useEffect, useRef, type ReactNode } from "react";

/** A small name at the top of the screen. It shows after the large word is gone, until its part ends. */
export function StickyTitle({ children }: { children: ReactNode }) {
  const title = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const el = title.current;
    if (!el) return;
    const sync = () => el.toggleAttribute("data-stuck", el.getBoundingClientRect().top <= 0.5);
    sync();
    window.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", sync);
    return () => {
      window.removeEventListener("scroll", sync);
      window.removeEventListener("resize", sync);
    };
  }, []);

  return <p className="stick" aria-hidden="true" ref={title}>{children}</p>;
}
