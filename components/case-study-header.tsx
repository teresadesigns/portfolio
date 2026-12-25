import type { ReactNode } from "react";
import { Tags } from "@/components/tags";

type CaseStudyHeaderProps = {
  title: string;
  /** Short description under the title. */
  lede?: ReactNode;
  role: string;
  timeline: string;
  team?: string;
  /** Extra rows for the facts table, after Team. */
  facts?: [string, ReactNode][];
  tags: string[];
};

// Same order on every case study: title, description, tags, then the facts table.
export function CaseStudyHeader({ title, lede, role, timeline, team, facts = [], tags }: CaseStudyHeaderProps) {
  return (
    <header>
      <h1 className="page-title" style={{ maxWidth: "22ch" }}>{title}</h1>
      {lede && <p className="cs-lede">{lede}</p>}
      <div style={{ marginTop: "20px" }}>
        <Tags items={tags} />
      </div>
      <div className="cs-facts" style={{ marginTop: "28px" }}>
        <p className="cs-facts-lab">Role</p>
        <p>{role}</p>
        <p className="cs-facts-lab">Timeline</p>
        <p>{timeline}</p>
        {team && (
          <>
            <p className="cs-facts-lab">Team</p>
            <p>{team.replace(/^Team:\s*/, "")}</p>
          </>
        )}
        {facts.map(([label, value]) => (
          <div key={label} style={{ display: "contents" }}>
            <p className="cs-facts-lab">{label}</p>
            <p>{value}</p>
          </div>
        ))}
      </div>
    </header>
  );
}
