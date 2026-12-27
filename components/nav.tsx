"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ThemeToggle } from "./theme-toggle";

// Only what a recruiter looks for. Playground and Reading are on the homepage and in the footer.
const pages = [
  { href: "/work", name: "Work" },
  { href: "/about", name: "About" },
];

export function Nav() {
  const path = usePathname();
  const current = (href: string) => (path === href ? "page" : path.startsWith(`${href}/`) ? "true" : undefined);
  return (
    <nav className="nav" aria-label="Main">
      <div className="wrap">
        <Link href="/" className="wordmark" aria-label="Teresa Yeh, home">[t]</Link>
        <ul>
          {pages.map((p) => <li key={p.href}><Link href={p.href} aria-current={current(p.href)}>{p.name}</Link></li>)}
          <li><a href="/resume.pdf" target="_blank" rel="noopener">Résumé</a></li>
          <li><ThemeToggle /></li>
        </ul>
      </div>
    </nav>
  );
}
