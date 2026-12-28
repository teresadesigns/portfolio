"use client";

import Link from "next/link";
import type { ReactNode } from "react";

/** A link to the homepage. On the homepage it goes back to the top, because Next.js stays where people are. */
export function HomeLink({ className, children }: { className: string; children: ReactNode }) {
  return (
    <Link
      href="/"
      className={className}
      aria-label="Teresa Yeh, home"
      onClick={(e) => {
        const here = !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey;
        if (here && window.location.pathname === "/") window.scrollTo(0, 0);
      }}
    >
      {children}
    </Link>
  );
}
