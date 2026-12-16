import type { Metadata } from "next";
import { Container } from "@/components/container";
import { PageHeader, Section } from "@/components/section";
import { getReading, type ReadingItem } from "@/lib/curius";

// Rebuilt from Curius at most every 6 hours.
export const revalidate = 21600;

export const metadata: Metadata = {
  title: "Reading",
  alternates: { canonical: "/reading" },
  description:
    "What Teresa Yeh is reading, with the passages she highlighted: research on dysphagia rehabilitation, technology adoption, mental workload and product design.",
};

const CURIUS_URL = "https://curius.app/teresayeh";
const SHOWN_HIGHLIGHTS = 3;

function shortDate(d: Date) {
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric", timeZone: "America/Los_Angeles" });
}

function yearOf(d: Date) {
  return d.toLocaleDateString("en-US", { year: "numeric", timeZone: "America/Los_Angeles" });
}

function Highlight({ text }: { text: string }) {
  return <blockquote className="reading-quote">{text}</blockquote>;
}

function Item({ item }: { item: ReadingItem }) {
  const shown = item.highlights.slice(0, SHOWN_HIGHLIGHTS);
  const more = item.highlights.slice(SHOWN_HIGHLIGHTS);
  return (
    <li className="reading-item">
      <time className="reading-date" dateTime={item.date.toISOString()}>
        {shortDate(item.date)}
      </time>
      <div>
        <h3 className="reading-title">
          {item.url ? (
            <a href={item.url} target="_blank" rel="noopener noreferrer">
              {item.title}
            </a>
          ) : (
            item.title
          )}
        </h3>
        <p className="reading-meta">
          {item.source}
          {item.tags.length > 0 && <> · {item.tags.join(", ")}</>}
        </p>
        {shown.map((h, i) => (
          <Highlight key={i} text={h} />
        ))}
        {more.length > 0 && (
          <details className="reading-more">
            <summary>
              {more.length} more highlight{more.length === 1 ? "" : "s"}
            </summary>
            {more.map((h, i) => (
              <Highlight key={i} text={h} />
            ))}
          </details>
        )}
      </div>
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

  return (
    <Container size="wide" padded>
      <PageHeader
        title="Reading"
        lede={
          <>
            What I&apos;ve been reading, and the passages I highlighted. Mostly research on rehabilitation,
            technology adoption and mental workload, plus product design. Saved on{" "}
            <a href={CURIUS_URL} target="_blank" rel="noopener noreferrer">
              Curius
            </a>
            .
          </>
        }
      />
      {items === null || items.length === 0 ? (
        <Section>
          <p className="sec-text">
            The reading list can&apos;t be loaded right now. It&apos;s also on{" "}
            <a href={CURIUS_URL} target="_blank" rel="noopener noreferrer">
              Curius
            </a>
            .
          </p>
        </Section>
      ) : (
        years.map(({ year, items }) => (
          <Section key={year} label={year}>
            <ul className="reading-list">
              {items.map((item) => (
                <Item key={item.id} item={item} />
              ))}
            </ul>
          </Section>
        ))
      )}
    </Container>
  );
}
