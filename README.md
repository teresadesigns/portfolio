# teresayeh.xyz

Portfolio site of Teresa Yeh, UX Researcher (MS HCDE, University of Washington). Live at **[www.teresayeh.xyz](https://www.teresayeh.xyz)**.

Built with Next.js 16 (App Router), React 19 and Tailwind CSS v4. Hosted on Vercel, which deploys every push to `main`.

## Run locally

```bash
pnpm install
pnpm dev        # http://localhost:3000
```

Before pushing, check that it builds and lints cleanly:

```bash
pnpm build
pnpm lint
```

## Where things live

| Path | What it is |
| --- | --- |
| `app/page.tsx` | Homepage: intro, numbered case study sections, Playground teaser, contact |
| `lib/projects.ts` | Case study titles, descriptions, results and tags, shared by the homepage and Work page |
| `app/work/page.tsx` | Work index |
| `app/work/ctar-training/` | CTAR case study (master's thesis) |
| `app/work/deskes/` | Də'skəs usability study |
| `app/work/spendsense/` | SpendSense case study |
| `app/work/project-4/` | Older backup of the CTAR case study (not linked, marked noindex) |
| `app/about/`, `app/playground/` | About, visual work gallery with a detail viewer |
| `app/thinking/` | Writing. Hidden from the nav and search until the first post; re-add the link in `components/nav.tsx`, `components/footer.tsx` and the homepage, and remove its `robots` noindex |
| `app/layout.tsx` | Fonts, site title, description, link-preview metadata and Person structured data for search |
| `app/sitemap.ts`, `app/robots.ts` | Sitemap and robots rules for search engines; add new pages to the sitemap |
| `app/icon.png`, `app/apple-icon.png`, `app/favicon.ico` | The blue `[t]` favicon |
| `app/not-found.tsx` | 404 page |
| `app/opengraph-image.tsx` | Generated link-preview image |
| `app/globals.css` | Colors, spacing variables, mobile rules |
| `components/` | Nav, footer, container, numbered `Section`, case-study header and left-edge outline, tags, gallery |
| `public/work/<project>/` | Case study images |
| `public/playground/` | Playground gallery images |

Unknown `/work/<slug>` and `/thinking/<slug>` URLs return a 404 page.

## Adding or updating content

- **New case study:** copy `app/work/spendsense/page.tsx` into a new folder under `app/work/`, put its images in `public/work/<name>/`, then add an entry to `lib/projects.ts` (it appears on the homepage and Work page) and to `app/sitemap.ts`.
- **Images:** use JPGs around 1600–2400px wide and under about 400 KB.
- **Resume:** `public/resume.pdf` is the public version, with phone number and address removed. Replace it with a file that has the same details removed.
- **Page titles:** each page exports `metadata.title`; the layout adds " · Teresa Yeh".

## Style

Inter for text and Instrument Serif italic for the blue `[t]` wordmark. The accent blue is `#0431E3` (`--accent`). Text colors are `#2B2B2B`, `#525252` and `#6E6E6E`; anything lighter is too faint to read as text. Layout follows the Pebble prototype: a small meta row, a light title, and sections that open with a blue rule, a blue label and a number (`components/section.tsx`).

## Search

The site sends a sitemap, robots rules, canonical URLs and Person structured data. To get indexed faster, add the site in Google Search Console and submit `https://www.teresayeh.xyz/sitemap.xml`.
