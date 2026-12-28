import { projects } from "@/lib/projects";
import { EMAIL, LINKEDIN, siteUrl } from "@/lib/seo";
import { essay } from "@/app/writing/voice-id/essay";

// A plain-text summary for AI assistants and recruiting tools, built from the same data as the site.
export function llmsIndex() {
  const work = projects
    .map((p) =>
      [
        `### [${p.title}](${siteUrl}${p.href}.md)`,
        `- Web page: ${siteUrl}${p.href}`,
        `- Role and dates: ${p.meta}`,
        `- What it is: ${p.description}`,
        p.result && `- Result: ${p.result}`,
        `- Methods and topics: ${p.tags.join(", ")}`,
      ]
        .filter(Boolean)
        .join("\n"),
    )
    .join("\n\n");

  return `# Teresa Yeh, UX researcher

> UX researcher focused on healthcare, behavior change and long-term adoption. MS student in Human Centered Design & Engineering at the University of Washington, graduating June 2027. M.Des and B.Des in Industrial Design, Tatung University, Taiwan. Based in Seattle.

- Looking for: full-time UX research and human factors roles in the US, starting after graduation in June 2027
- Methods: mixed-methods research design, usability testing and moderation, user interviews, survey design, thematic analysis, statistical analysis (Spearman's correlation, Mann-Whitney U, Kruskal-Wallis H, PLS-SEM)
- Tools: Atlas.ti, SmartPLS, Python, Excel, Tableau, Figma
- Languages: English (professional), Mandarin (native)

Every case study below links to a full Markdown copy. The whole portfolio is also in one file: ${siteUrl}/llms-full.txt

## Case studies

${work}

## Thoughts

- [${essay.title}](${siteUrl}${essay.path}.md): ${essay.description}

## More

- [About](${siteUrl}/about.md): background, and why Teresa works on healthcare
- [Resume (PDF)](${siteUrl}/resume.pdf)
- [Playground](${siteUrl}/playground.md): product concepts, illustrations and visual design
- [Reading](${siteUrl}/reading): papers and articles Teresa saves, with highlights

## Contact

- Email: ${EMAIL}
- LinkedIn: ${LINKEDIN}
`;
}
