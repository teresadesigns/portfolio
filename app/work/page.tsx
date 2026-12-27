import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { Container } from "@/components/container";
import { PageHeader } from "@/components/section";
import { Panel } from "@/components/panel";
import { Picture } from "@/components/pictures";
import { projects } from "@/lib/projects";

export const metadata = pageMetadata({
  path: "/work",
  title: "Work",
  description: "UX research case studies by Teresa Yeh: healthcare, behavior change and long-term adoption.",
});

// The same projects as the homepage, as a list people can read quickly.
export default function WorkPage() {
  return (
    <Container size="wide" padded>
      <PageHeader title="Work" lede="Five studies. Each one shows what I did and what came out of it." />
      <ul className="rows">
        {projects.map((p) => (
          <li key={p.href} data-tone={p.tone} data-toc={p.short} id={p.href.split("/").pop()}>
            <Link href={p.href}>
              <Panel href={p.href}><div className="rows-pic"><Picture href={p.href} /></div></Panel>
              <div className="rows-title">
                <h2>{p.title}</h2>
                <p>{p.meta}</p>
              </div>
              <div className="rows-did">
                <h3>What I did</h3>
                <p>{p.how}</p>
              </div>
              <div className="rows-out">
                <h3>What came out</h3>
                <p>{p.line}</p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </Container>
  );
}
