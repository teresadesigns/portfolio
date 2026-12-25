// Teresa's public reading list on Curius (https://curius.app/teresayeh), for the Reading page.

const HANDLE = "teresayeh";
const PAGE_SIZE = 100;
const MAX_PAGES = 10;

// Saves with any of these tags stay off the site (personal, not professional reading).
// Edit this list to show or hide more.
export const HIDDEN_TAGS = [
  "shooting",
  "life",
  "religion",
  "vlog inspiration",
  "english learning",
  "study abroad",
  "Prompt",
];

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
  const parts = raw.split(/\s*\|\s*/).filter(Boolean);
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
  return t || raw;
}

function toItem(b: RawBookmark): ReadingItem {
  let host = "";
  try {
    host = new URL(b.link.url).hostname.replace(/^www\./, "");
  } catch {}
  const loginOnly = LOGIN_ONLY_HOSTS.some((h) => host.endsWith(h));
  return {
    id: String(b.id),
    date: new Date(b.createdAt),
    title: cleanTitle(decodeEntities(b.link.title || host), host),
    url: loginOnly ? null : b.link.url,
    source: loginOnly ? "Library database" : host,
    tags: (b.tags ?? []).map((t) => t.name),
    highlights: (b.highlights ?? [])
      // Rejoin words split by a PDF line break ("per- spectives" -> "perspectives").
      .map((h) => (h.text ?? "").replace(/(\p{Ll})-\s+(\p{Ll})/gu, "$1$2").replace(/\s+/g, " ").trim())
      .filter(Boolean),
  };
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
      if (!res.ok) return null;
      const body = await res.json();
      const batch: RawBookmark[] = body?.result?.data?.bookmarks ?? [];
      raw.push(...batch);
      if (batch.length < PAGE_SIZE) break;
    }
  } catch {
    return null;
  }
  return raw
    .filter((b) => !(b.tags ?? []).some((t) => HIDDEN_TAGS.includes(t.name)))
    .map(toItem)
    .sort((a, b) => b.date.getTime() - a.date.getTime());
}
