import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/page-header";
import { Panel } from "@/components/panel";
import { Picture } from "@/components/pictures";
import { ProjectTitle } from "@/components/project-title";
import { projects } from "@/lib/projects";

export const metadata = pageMetadata({
  path: "/work",
  title: "UX research case studies",
  description:
    "Five case studies by Teresa Yeh, UX researcher, on swallowing training for older adults, mental wellness in Kenya, budgeting, clinic visits and Notion.",
});

// The same projects as the homepage, as a list people can read quickly.
export default function WorkPage() {
  return (
    <div className="wrap">
      <PageHeader title="Work" lede="Five projects, with what I did and what came out of each one." />
      <ul className="rows">
        {projects.map((p, i) => {
          const id = p.href.split("/").pop();
          return (
            <li key={p.href} data-tone={p.tone}>
              <Link href={p.href} aria-labelledby={`${id}-title`} aria-describedby={`${id}-did ${id}-out`}>
                <Panel href={p.href}><div className="rows-pic"><Picture href={p.href} first={i === 0} sizes="(max-width: 600px) 100vw, 400px" /></div></Panel>
                <div>
                  <h2 id={`${id}-title`}><ProjectTitle title={p.title} /></h2>
                  <p>{p.meta.split(" · ").map((x) => <span key={x}>{x}</span>)}</p>
                </div>
                <div id={`${id}-did`}>
                  <h3>What I did</h3>
                  <p>{p.how}</p>
                </div>
                <div id={`${id}-out`}>
                  <h3>What came out of it</h3>
                  <p>{p.result}</p>
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
