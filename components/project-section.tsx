import Link from "next/link";
import { Section } from "@/components/section";
import { Tags } from "@/components/tags";
import type { Project } from "@/lib/projects";

export function ProjectSection({ project: p, num }: { project: Project; num: string }) {
  return (
    <Section label="Case study" num={num}>
      <Link href={p.href} className="work-card" style={{ display: "block", borderBottom: "none", color: "inherit" }}>
        <h2 className="sec-title">{p.title}</h2>
        <p className="sec-meta">{p.meta}</p>
        <div className="sec-img">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={p.image} alt={p.alt} loading="lazy" style={{ objectPosition: p.imagePosition ?? "center" }} />
        </div>
        <p className="sec-text">{p.description}</p>
        {p.result && (
          <p className="sec-result">
            <span>Result</span>
            {p.result}
          </p>
        )}
        <Tags items={p.tags} />
        <p className="sec-link">Read case study →</p>
      </Link>
    </Section>
  );
}
