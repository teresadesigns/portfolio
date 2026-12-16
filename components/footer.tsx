import Link from "next/link";
import { Container } from "./container";

export function Footer() {
  return (
    <footer style={{
      borderTop: "1px solid var(--border)",
      marginTop: "50px",
      padding: "var(--spacing-block) var(--page-padding-x)",
    }}>
      <Container size="wide">
        <div style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          gap: "50px",
        }}>
          {/* Left: logomark + contact */}
          <div style={{ display: "flex", flexDirection: "column", gap: "var(--spacing-inline)" }}>
            <Link
              href="/"
              className="wordmark"
              style={{ fontSize: "30px", lineHeight: 1, borderBottom: "none" }}
            >
              [t]
            </Link>
            <div style={{ display: "flex", flexDirection: "column", gap: "4px", marginTop: "0px" }}>
              <p style={{ fontSize: "0.875rem", color: "var(--foreground-muted)", fontWeight: 600 }}>Let&apos;s connect!</p>
              <a
                href="mailto:teresa.yeh1999@gmail.com"
                style={{ fontSize: "0.875rem", color: "var(--foreground-muted)", borderBottom: "none", textDecoration: "underline", textDecorationColor: "var(--foreground-muted)", textUnderlineOffset: "3px" }}
              >
                teresa.yeh1999@gmail.com
              </a>
              <a
                href="https://linkedin.com/in/teresa-yeh"
                target="_blank"
                rel="noopener noreferrer"
                style={{ fontSize: "0.875rem", color: "var(--foreground-muted)", borderBottom: "none", textDecoration: "underline", textDecorationColor: "var(--foreground-muted)", textUnderlineOffset: "3px" }}
              >
                LinkedIn
              </a>
            </div>
          </div>

          {/* Right: nav links */}
          <nav style={{ display: "flex", flexDirection: "column", gap: "4px", alignItems: "flex-start" }}>
            <Link href="/"          style={{ fontSize: "0.875rem", color: "var(--foreground-muted)", borderBottom: "none", textDecoration: "underline", textDecorationColor: "var(--foreground-muted)", textUnderlineOffset: "3px" }}>Home</Link>
            <Link href="/work"      style={{ fontSize: "0.875rem", color: "var(--foreground-muted)", borderBottom: "none", textDecoration: "underline", textDecorationColor: "var(--foreground-muted)", textUnderlineOffset: "3px" }}>Work</Link>
            <Link href="/about"     style={{ fontSize: "0.875rem", color: "var(--foreground-muted)", borderBottom: "none", textDecoration: "underline", textDecorationColor: "var(--foreground-muted)", textUnderlineOffset: "3px" }}>About</Link>
            <Link href="/playground" style={{ fontSize: "0.875rem", color: "var(--foreground-muted)", borderBottom: "none", textDecoration: "underline", textDecorationColor: "var(--foreground-muted)", textUnderlineOffset: "3px" }}>Playground</Link>
            <Link href="/reading"    style={{ fontSize: "0.875rem", color: "var(--foreground-muted)", borderBottom: "none", textDecoration: "underline", textDecorationColor: "var(--foreground-muted)", textUnderlineOffset: "3px" }}>Reading</Link>
          </nav>
        </div>
      </Container>
    </footer>
  );
}
