import Link from "next/link";
import { LINKEDIN } from "@/lib/seo";
import { Email } from "./email";
import { HomeLink } from "./home-link";
import { Signature } from "./signature";

export function Footer() {
  return (
    <footer className="foot">
      <div className="wrap">
        <div>
          <HomeLink className="foot-home"><Signature width={190} /></HomeLink>
          <p><Email /></p>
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
