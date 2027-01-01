import { titleLines } from "@/lib/projects";

/** The title of a project. The part after a colon always starts on a new line. */
export function ProjectTitle({ title }: { title: string }) {
  const [first, rest] = titleLines(title);
  return rest ? <><span className="title-part">{first}</span> <span className="title-part">{rest}</span></> : first;
}
