import Link from "next/link";
import { Container } from "./container";
import { ThemeToggle } from "./theme-toggle";

export function Nav() {
  return (
    <nav className="site-nav" aria-label="Main">
      <Container size="wide" padded>
        <div>
          <Link href="/" className="wordmark" aria-label="Teresa Yeh, home">[t]</Link>
          <ul>
            <li><Link href="/work">Work</Link></li>
            {/* Thinking is hidden until there is writing to show. */}
            <li><Link href="/about">About</Link></li>
            <li className="nav-hide-sm"><Link href="/reading">Reading</Link></li>
            <li><Link href="/playground">Playground</Link></li>
            <li><a href="/resume.pdf" target="_blank" rel="noopener">Résumé</a></li>
            <li><ThemeToggle /></li>
          </ul>
        </div>
      </Container>
    </nav>
  );
}
