import { pageMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/page-header";
import { bestHighlight, getReading, type ReadingItem } from "@/lib/curius";

// Rebuilt from Curius at most every 6 hours.
export const revalidate = 21600;

export const metadata = pageMetadata({
  path: "/reading",
  title: "Reading",
  description:
    "Papers and articles Teresa Yeh is reading, with highlighted passages. Research on dysphagia rehabilitation, technology adoption and mental workload.",
});

const CURIUS_URL = "https://curius.app/teresayeh";

function shortDate(d: Date) {
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric", timeZone: "America/Los_Angeles" });
}

function yearOf(d: Date) {
  return d.toLocaleDateString("en-US", { year: "numeric", timeZone: "America/Los_Angeles" });
}

// Some titles are not in English. A screen reader needs to know, so it can use the right voice.
const CHINESE = /([\u3000-\u303f\u3400-\u9fff\uff00-\uffef]+(?:\s+[\u3000-\u303f\u3400-\u9fff\uff00-\uffef]+)*)/;
const LANGUAGES: Record<string, string> = {
  "Revisão analítica das escalas de disfagia": "pt",
  "Untersuchungen über den Grad der geistigen Beanspruchung": "de",
};

function inLanguage(title: string) {
  if (LANGUAGES[title]) return <span lang={LANGUAGES[title]}>{title}</span>;
  return title.split(CHINESE).map((part, i) => (i % 2 ? <span key={i} lang="zh-Hant">{part}</span> : part));
}

function Item({ item }: { item: ReadingItem }) {
  const marked = bestHighlight(item);
  return (
    <li>
      <time dateTime={item.date.toISOString()}>{shortDate(item.date)}</time>
      <div>
        <h3>
          {item.url ? <a href={item.url} target="_blank" rel="noopener">{inLanguage(item.title)}</a> : inLanguage(item.title)}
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

  const curius = <a href={CURIUS_URL} target="_blank" rel="noopener">Curius</a>;

  return (
    <div className="wrap">
      <PageHeader
        title="Reading"
        lede={<>Papers and articles I’ve been reading, and the passages I highlighted. The list comes from {curius}, where I save what I read.</>}
      />
      {years.length === 0 ? (
        <p className="page-note">The reading list can’t be loaded right now. It’s also on {curius}.</p>
      ) : (
        years.map(({ year, items }) => (
          <section key={year} id={`y${year}`} className="reads" data-toc={year} data-tone="yellow">
            <h2 className="band">{year}</h2>
            <ul>
              {items.map((item) => (
                <Item key={item.id} item={item} />
              ))}
            </ul>
          </section>
        ))
      )}
    </div>
  );
}
