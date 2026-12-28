"use client";

import { useEffect, useRef, type ReactNode } from "react";

/** The title of the projects on the homepage. It stays at the top of the screen until its part ends. */
export function StickyTitle({ children }: { children: ReactNode }) {
  const title = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const el = title.current;
    if (!el) return;
    const sync = () => {
      const { position, top } = getComputedStyle(el);
      el.toggleAttribute("data-stuck", position === "sticky" && el.getBoundingClientRect().top <= parseFloat(top) + 0.5);
    };
    sync();
    window.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", sync);
    return () => {
      window.removeEventListener("scroll", sync);
      window.removeEventListener("resize", sync);
    };
  }, []);

  return <h2 className="stick" ref={title}><span>{children}</span></h2>;
}
