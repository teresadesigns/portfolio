import { MetaRow } from "@/components/section";
import { Tags } from "@/components/tags";

type CaseStudyHeaderProps = {
  title: string;
  role: string;
  timeline: string;
  team?: string;
  tags: string[];
};

export function CaseStudyHeader({ title, role, timeline, team, tags }: CaseStudyHeaderProps) {
  return (
    <header>
      <MetaRow items={["Teresa Yeh", "Case study", timeline.split(" · ")[0]]} />
      <h1 className="page-title" style={{ maxWidth: "20ch" }}>{title}</h1>
      <div className="cs-facts">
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
      </div>
      <div style={{ marginTop: "28px" }}>
        <Tags items={tags} />
      </div>
    </header>
  );
}
