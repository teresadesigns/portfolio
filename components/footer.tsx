import Link from "next/link";
import { EMAIL, LINKEDIN } from "@/lib/seo";
import { Signature } from "./signature";

export function Footer() {
  return (
    <footer className="foot">
      <div className="wrap">
        <div>
          <Signature width={190} />
          <p><a href={`mailto:${EMAIL}`}>{EMAIL}</a></p>
          <p><a href={LINKEDIN} target="_blank" rel="noopener">LinkedIn</a></p>
        </div>
        <nav aria-label="Footer">
          <ul>
            <li><Link href="/work">Work</Link></li>
            <li><Link href="/about">About</Link></li>
            <li><a href="/resume.pdf" target="_blank" rel="noopener">Resume</a></li>
            <li><Link href="/writing/voice-id">Thoughts</Link></li>
            <li><Link href="/playground">Playground</Link></li>
            <li><Link href="/reading">Reading</Link></li>
          </ul>
        </nav>
      </div>
    </footer>
  );
}
