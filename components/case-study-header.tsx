import type { ReactNode } from "react";
import { Panel } from "@/components/panel";
import { Picture } from "@/components/pictures";
import { project } from "@/lib/projects";

type CaseStudyHeaderProps = {
  href: string;
  title: string;
  /** Two or three sentences under the title. */
  lede: ReactNode;
  /** Up to four numbers people can read in one look. */
  numbers: { n: string; text: string }[];
  /** Role, timeline, team and anything else a recruiter looks for. */
  facts: [string, ReactNode][];
  /** Something to use in place of the project’s picture. It fills the panel around the title. */
  children?: ReactNode;
};

// The same top on every case study. The project’s color and picture come along from the homepage.
export function CaseStudyHeader({ href, title, lede, numbers, facts, children }: CaseStudyHeaderProps) {
  return (
    <header className="top" data-tone={project(href).tone}>
      <Panel href={href}>
        <div className="top-band">
          <div className="top-in" data-live={children ? true : undefined}>
            <div className="top-say">
              <h1>{title}</h1>
              <p>{lede}</p>
            </div>
            {children ?? <div className="top-pic"><Picture href={href} /></div>}
          </div>
        </div>
      </Panel>
      <div className="top-under">
        <dl className="nums" data-count={numbers.length}>
          {numbers.map((x) => (
            <div key={x.text}><dt>{x.text}</dt><dd>{x.n}</dd></div>
          ))}
        </dl>
        <dl className="facts">
          {facts.map(([label, value]) => (
            <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
          ))}
        </dl>
      </div>
    </header>
  );
}
