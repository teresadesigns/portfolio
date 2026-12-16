import Link from "next/link";
import { Container } from "./container";

export function Nav() {
  return (
    <nav style={{
      borderBottom: "1px solid var(--border)",
      padding: "var(--spacing-element) var(--page-padding-x)"
    }}>
      <Container size="wide">
        <div style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: "var(--spacing-block)"
        }}>
          <Link
            href="/"
            className="wordmark"
              style={{ fontSize: "30px", lineHeight: 1, borderBottom: "none" }}
          >
            [t]
          </Link>

          <ul className="nav-links" style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "flex-end",
            gap: "var(--spacing-block)",
            alignItems: "center"
          }}>
            <li>
              <Link href="/work" style={{ borderBottom: "none" }}>Work</Link>
            </li>
            <li>
              <Link href="/thinking" style={{ borderBottom: "none" }}>Thinking</Link>
            </li>
            <li>
              <Link href="/about" style={{ borderBottom: "none" }}>About</Link>
            </li>
            <li>
              <Link href="/playground" style={{ borderBottom: "none" }}>Playground</Link>
            </li>
          </ul>
        </div>
      </Container>
    </nav>
  );
}
