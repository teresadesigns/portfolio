import Link from "next/link";
import { projects } from "@/lib/projects";

// End-of-case-study links: back to all work, and on to the next project (wrapping around).
export function NextProject({ current }: { current: string }) {
  const i = projects.findIndex((p) => p.href === current);
  const next = projects[(i + 1) % projects.length];
  return (
    <>
      <Link href="/work">← All work</Link>
      {i !== -1 && next.href !== current && (
        <Link href={next.href} style={{ textAlign: "right" }}>
          Next: {next.title} →
        </Link>
      )}
    </>
  );
}
