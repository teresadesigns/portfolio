import type { ReactNode } from "react";
import { Panel } from "@/components/panel";
import { Picture } from "@/components/pictures";
import { NextProject } from "@/components/next-project";
import { ProjectTitle } from "@/components/project-title";
import { project } from "@/lib/projects";
import { CaseStudyJsonLd, pageMetadata } from "@/lib/seo";

type CaseStudyProps = {
  href: string;
  /** Two or three sentences under the title. */
  lede: ReactNode;
  /** Up to four numbers people can read in one look. */
  numbers: { n: string; text: string }[];
  /** Role, time, team and anything else a recruiter looks for. */
  facts: [string, ReactNode][];
  /** Something to use in place of the project’s picture. It fills the panel around the title. */
  live?: ReactNode;
  /** Where the picture at the top is from, when it is not from the project. */
  credit?: string;
  children: ReactNode;
};

// The same frame for every case study. The color and the picture come along from the homepage,
// and the page ends with the next project.
export function CaseStudy({ href, lede, numbers, facts, live, credit, children }: CaseStudyProps) {
  const { tone, title } = project(href);
  return (
    <article className="case-study" data-tone={tone}>
      <CaseStudyJsonLd href={href} />
      <header className="top">
        <Panel href={href}>
          <div className="top-band">
            <div className="top-in wrap" data-live={live ? true : undefined}>
              <div className="top-say">
                <h1><ProjectTitle title={title} /></h1>
                <p>{lede}</p>
              </div>
              {live ?? (
                <div className="top-pic">
                  <Picture href={href} first />
                  {credit && <p className="top-credit">{credit}</p>}
                </div>
              )}
            </div>
          </div>
        </Panel>
        <div className="wrap">
          <ul className="nums" data-count={numbers.length}>
            {numbers.map((x) => (
              <li key={x.text}><strong>{x.n}</strong><span>{x.text}</span></li>
            ))}
          </ul>
          <dl className="facts">
            {facts.map(([label, value]) => (
              <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
            ))}
          </dl>
        </div>
      </header>
      {children}
      <NextProject current={href} />
    </article>
  );
}

/** Title, description and share picture for one case study. */
export function studyMetadata(href: string) {
  const { title, description } = project(href);
  return pageMetadata({ path: href, title, description, ownImage: true, type: "article" });
}
