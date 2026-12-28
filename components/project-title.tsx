import { titleLines } from "@/lib/projects";

/** The title of a project. The part after a colon always starts on a new line. */
export function ProjectTitle({ title }: { title: string }) {
  const [first, rest] = titleLines(title);
  return rest ? <>{first} <span className="title-rest">{rest}</span></> : first;
}
