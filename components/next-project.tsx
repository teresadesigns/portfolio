import Link from "next/link";
import { Panel } from "@/components/panel";
import { Picture } from "@/components/pictures";
import { ProjectTitle } from "@/components/project-title";
import { projects } from "@/lib/projects";

// End of a case study. The next project waits in its own color, and opens into its page.
export function NextProject({ current }: { current: string }) {
  const next = projects[(projects.findIndex((p) => p.href === current) + 1) % projects.length];
  return (
    <nav className="end" aria-label="More case studies">
      <Link href={next.href} data-tone={next.tone} aria-label={`Next project, ${next.title}`}>
        <Panel href={next.href}>
          <div className="end-band">
            <div className="end-in wrap">
              <div className="end-say">
                <p>Next project</p>
                <p><ProjectTitle title={next.title} /></p>
              </div>
              <div className="end-pic"><Picture href={next.href} /></div>
            </div>
          </div>
        </Panel>
      </Link>
      <p className="end-all wrap"><Link href="/work">All work</Link></p>
    </nav>
  );
}
