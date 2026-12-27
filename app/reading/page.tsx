import { pageMetadata } from "@/lib/seo";
import { Container } from "@/components/container";
import { PageHeader } from "@/components/section";
import { getReading, type ReadingItem } from "@/lib/curius";

// Rebuilt from Curius at most every 6 hours.
export const revalidate = 21600;

export const metadata = pageMetadata({
  path: "/reading",
  title: "Reading",
  description:
    "What Teresa Yeh is reading, with the passages she highlighted: research on dysphagia rehabilitation, technology adoption, mental workload and product design.",
});

const CURIUS_URL = "https://curius.app/teresayeh";

// One highlight that reads as a full thought. The rest are on Curius.
// Some highlights start in the middle of a word or a sentence, and those are left out.
const STARTS_WELL = /^(["“‘(]?[A-Z0-9]|(the|a|an|we|in|to|people|it|there|when|if)\s)/;

function best(highlights: string[]) {
  const good = highlights.filter((h) => STARTS_WELL.test(h) && h.split(/\s+/).length >= 7 && h.length <= 260);
  return good.find((h) => /[.?!”"]$/.test(h)) ?? good[0];
}

function shortDate(d: Date) {
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric", timeZone: "America/Los_Angeles" });
}

function yearOf(d: Date) {
  return d.toLocaleDateString("en-US", { year: "numeric", timeZone: "America/Los_Angeles" });
}

function Item({ item }: { item: ReadingItem }) {
  const marked = best(item.highlights);
  return (
    <li>
      <time dateTime={item.date.toISOString()}>{shortDate(item.date)}</time>
      <div>
        <h3>
          {item.url ? <a href={item.url} target="_blank" rel="noopener noreferrer">{item.title}</a> : item.title}
        </h3>
        <p>{[item.source, ...item.tags].join(", ")}</p>
      </div>
      {marked && <blockquote><mark>{marked}</mark></blockquote>}
    </li>
  );
}

export default async function ReadingPage() {
  const items = await getReading();

  const years: { year: string; items: ReadingItem[] }[] = [];
  for (const item of items ?? []) {
    const year = yearOf(item.date);
    const last = years[years.length - 1];
    if (last?.year === year) last.items.push(item);
    else years.push({ year, items: [item] });
  }

  const curius = <a href={CURIUS_URL} target="_blank" rel="noopener noreferrer">Curius</a>;

  return (
    <Container size="wide" padded>
      <PageHeader
        title="Reading"
        lede={
          <>
            What I’ve been reading, and the passages I highlighted. Mostly research on rehabilitation,
            technology adoption and mental workload, plus product design. Everything I save is on {curius}.
          </>
        }
      />
      {years.length === 0 ? (
        <p className="page-note">The reading list can’t be loaded right now. It’s also on {curius}.</p>
      ) : (
        years.map(({ year, items }) => (
          <section key={year} className="reads" data-toc={year} data-tone="yellow">
            <h2 className="band">{year}</h2>
            <ul>
              {items.map((item) => (
                <Item key={item.id} item={item} />
              ))}
            </ul>
          </section>
        ))
      )}
    </Container>
  );
}
