// Teresa's public reading list on Curius (https://curius.app/teresayeh), for the Reading page.

const HANDLE = "teresayeh";
const PAGE_SIZE = 100;
const MAX_PAGES = 10;

// Saves with any of these tags stay off the site (personal, not professional reading).
// Edit this list to show or hide more.
const HIDDEN_TAGS = [
  "shooting",
  "life",
  "religion",
  "vlog inspiration",
  "english learning",
  "study abroad",
  "Prompt",
  "partnership",
  "portfolio",
];

// Front pages, search pages and shop pages. They are saved links, but they are not reading.
const HIDDEN_URLS = [
  /^https?:\/\/[^/]+\/?(\?|$)/,
  /bbc\.com\/news$/,
  /iso\.org\/search/,
  /curius\.app/,
  /games\.jmir\.org\/2023$/,
  /gyenno\.com/,
  /cybermedic\.co\.kr/,
  /ebookcentral\.proquest\.com/,
];

// Some PDFs and cut-off pages have no real title. These come from the publishers.
const TITLES: [RegExp, string][] = [
  [/s12603-019-1256-0/, "Utility of the Eating Assessment Tool-10 (EAT-10) in Evaluating Self-Reported Dysphagia Associated with Oral Frailty in Japanese Community-Dwelling Older People"],
  [/PMC9271401/, "Best Practice Recommendations for Geriatric Dysphagia Management with 5 Ws and 1H"],
  [/2016\/03150\/what_do_stroke/, "What Do Stroke Patients Look for in Game-Based Rehabilitation"],
  [/2021\/12030\/electromyographic/, "Electromyographic study assessing swallowing function in subacute stroke patients with respiratory muscle weakness"],
  [/LvnVHDbdrdnQW5x4XFMskcM/, "Revisão analítica das escalas de disfagia"],
];

// The tags as Teresa typed them, and how they read on the page. An empty name hides the tag.
const TAG_NAMES: Record<string, string> = {
  "chin tuck against resistant": "chin tuck against resistance",
  "swallow excercise aid": "swallow exercise aid",
  "resources/ toolkit": "resources",
  "UTAUT2 related": "technology adoption",
  "to cite": "",
};

// Links that only open with a UW login. These are shown without a link.
const LOGIN_ONLY_HOSTS = ["offcampus.lib.washington.edu", "ebookcentral.proquest.com"];

type RawBookmark = {
  id: number | string;
  createdAt: string;
  link: { url: string; title: string };
  highlights?: { text?: string | null }[] | null;
  tags?: { name: string }[] | null;
};

export type ReadingItem = {
  id: string;
  date: Date;
  title: string;
  url: string | null;
  source: string;
  tags: string[];
  highlights: string[];
};

function decodeEntities(s: string) {
  return s
    .replace(/&amp;/g, "&")
    .replace(/&apos;|&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .trim();
}

// Page titles often repeat the site name ("… | HealthTech Magazine"); the source line already says it.
const SITE_SUFFIXES = ["NCBI Bookshelf", "NN/G", "EBSCO", "PMC"];

function cleanTitle(raw: string, host: string) {
  const parts = raw.split(/\s*\|\s*/).filter((p) => p && p !== "Sci-Hub");
  const fullText = parts.indexOf("Free Full-Text");
  let t = parts[0] ?? raw;
  if (fullText >= 0 && parts[fullText + 1]) t = parts[fullText + 1];
  else if (t.length < 15 && parts.length > 1) t = parts.reduce((a, b) => (b.length > a.length ? b : a));
  const m = t.match(/^(.{12,}?)\s+[-–—·]\s+([^-–—·]+)$/);
  if (m) {
    const tail = m[2].toLowerCase().replace(/[^a-z0-9]/g, "");
    const site = host.split(".").slice(-2)[0] ?? "";
    if (SITE_SUFFIXES.includes(m[2].trim()) || (site.length > 3 && tail.includes(site))) t = m[1];
  }
  t = t.replace(/\s+(?:on JSTOR|:: SSRN)$/, "").replace(/([^.])\.$/, "$1").trim();
  // Library databases shout some titles in capitals.
  if (t.length > 12 && t === t.toUpperCase() && /\p{Lu}/u.test(t)) {
    t = t
      .toLowerCase()
      .replace(/(^|\s)(\p{Ll})(\p{L}*)/gu, (_, sp, first, rest) =>
        sp && /^(a|an|and|for|in|of|on|or|the|to)$/.test(first + rest) ? sp + first + rest : sp + first.toUpperCase() + rest,
      );
  }
  // Journals add their own name, the authors or the volume to the title of the page.
  t = t
    .replace(/^(?:JMIR Serious Games - |Full article: |View of |\(PDF\) )/, "")
    .replace(/ - [^-]+ - (?:19|20)\d\d - .+$/, "")
    .replace(/ - [^-]+, 20\d\d$/, "")
    .replace(/: [A-Z][^:]+: Vol \d.*$| in: Journal of .+$|\. [A-Z]\w+, \d+\(\d+\), [\d–-]+$/, "")
    .replace(/ by Paul Benjamin Lowry.*$| - Silicon Valley Product Group.*$| – Geo's Notepad.*$|｜Airiti Library.*$| - an overview$| - Atos medical$/, "")
    .replace(/(\p{L})'(?=\p{L}|\s)/gu, "$1’")
    .replace(/"([^"]+)"/g, "“$1”")
    .trim();
  return t || raw;
}

// Links go to the publisher, and the private parts of a library or newsletter link are taken out.
function cleanUrl(raw: string) {
  const doi = raw.match(/sci-hub\.[a-z]+\/(10\..+)$/)?.[1];
  if (doi) return `https://doi.org/${doi}`;
  const pii = raw.match(/pdf\.sciencedirectassets\.com\/.+\/1-s2\.0-(\w+)\/[^/]+\.pdf/)?.[1];
  if (pii) return `https://www.sciencedirect.com/science/article/pii/${pii}`;
  try {
    const u = new URL(raw);
    for (const k of [...u.searchParams.keys()]) if (/^(casa_token|utm_|guccounter|triedRedirect)/.test(k)) u.searchParams.delete(k);
    return u.href;
  } catch {
    return raw;
  }
}

function toItem(b: RawBookmark): ReadingItem {
  const url = cleanUrl(b.link.url);
  let host = "";
  try {
    host = new URL(url).hostname.replace(/^www\./, "");
  } catch {}
  const loginOnly = LOGIN_ONLY_HOSTS.some((h) => host.endsWith(h));
  return {
    id: String(b.id),
    date: new Date(b.createdAt),
    title: TITLES.find(([at]) => at.test(b.link.url))?.[1] ?? cleanTitle(decodeEntities(b.link.title || host), host),
    url: loginOnly ? null : url,
    source: loginOnly ? "Library database" : host,
    tags: (b.tags ?? []).map((t) => TAG_NAMES[t?.name] ?? t?.name).filter(Boolean),
    highlights: (b.highlights ?? [])
      // Rejoin words split by a PDF line break ("per- spectives" -> "perspectives").
      .map((h) => (h?.text ?? "").replace(/(\p{Ll})-\s+(\p{Ll})/gu, "$1$2").replace(/\s+/g, " ").trim())
      // Two words that lost their space when they were copied from a PDF.
      .map((h) => h.replace("inhumans", "in humans").replace("Feedingis", "Feeding is"))
      .filter(Boolean),
  };
}

// Curius is not our service. A record without a real link or date is left out, so it can't take the page down.
const usable = (b: RawBookmark | null) => !!b && URL.canParse(b.link?.url ?? "") && !Number.isNaN(Date.parse(b.createdAt));

// The first build must work without Curius. After that an error is better, because Next then keeps the last good page.
function unreachable(): null {
  if (process.env.NEXT_PHASE === "phase-production-build" || process.env.NODE_ENV !== "production") return null;
  throw new Error("Curius did not answer, so the last good page stays.");
}

// Newest first. Returns null if Curius can't be reached, so the page can say so.
export async function getReading(): Promise<ReadingItem[] | null> {
  const raw: RawBookmark[] = [];
  try {
    for (let page = 0; page < MAX_PAGES; page++) {
      const input = encodeURIComponent(JSON.stringify({ handle: HANDLE, page, limit: PAGE_SIZE }));
      const res = await fetch(`https://curius.app/trpc/bookmark.listByHandle?input=${input}`, {
        headers: { Accept: "application/json" },
        next: { revalidate: 21600 },
        signal: AbortSignal.timeout(15000),
      });
      if (!res.ok) return unreachable();
      const body = await res.json();
      const batch: RawBookmark[] | undefined = body?.result?.data?.bookmarks;
      if (!Array.isArray(batch)) return unreachable();
      raw.push(...batch);
      if (batch.length < PAGE_SIZE) break;
    }
  } catch {
    return null;
  }
  // The same paper can be saved from two places. Only the newest one stays.
  const seen = new Set<string>();
  return raw
    .filter(usable)
    .filter((b) => !(b.tags ?? []).some((t) => HIDDEN_TAGS.includes(t?.name)) && !HIDDEN_URLS.some((r) => r.test(b.link.url)))
    .map(toItem)
    .sort((a, b) => b.date.getTime() - a.date.getTime())
    .filter(({ title }) => {
      const key = title.toLowerCase().replace(/[^\p{L}\d]/gu, "");
      return !seen.has(key) && seen.add(key);
    });
}

// One highlight that reads as a full thought. The rest are on Curius.
// Some highlights start in the middle of a sentence, or are only the title again, and those are left out.
const STARTS_WELL = /^["“‘(]?[A-Z0-9]/;

export function bestHighlight({ highlights, title }: ReadingItem) {
  const good = highlights.filter((h) => STARTS_WELL.test(h) && h !== title && h.split(/\s+/).length >= 7 && h.length <= 260);
  return good.find((h) => /[.?!”"]$/.test(h)) ?? good[0];
}

// Two papers for the homepage, found by a part of their link.
const FEATURED = ["what_do_stroke_patients", "s12984-021-00864-w"];

export async function getFeatured() {
  const items = (await getReading()) ?? [];
  return FEATURED.flatMap((part) => {
    const item = items.find((i) => i.url?.includes(part));
    const marked = item && bestHighlight(item);
    return marked ? [{ id: item.id, title: item.title, source: item.source, marked }] : [];
  });
}
