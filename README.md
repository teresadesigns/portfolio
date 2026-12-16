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
| `app/page.tsx` | Homepage: hero, Selected Work cards, Thinking Out Loud, Playground teaser |
| `app/work/page.tsx` | Work index |
| `app/work/ctar-training/` | CTAR case study (master's thesis) |
| `app/work/deskes/` | Də'skəs usability study |
| `app/work/spendsense/` | SpendSense case study |
| `app/work/project-4/` | Older backup of the CTAR case study (not linked) |
| `app/about/`, `app/playground/`, `app/thinking/` | About, visual work gallery, writing (coming soon) |
| `app/layout.tsx` | Site title, description and link-preview metadata |
| `app/opengraph-image.tsx` | Generated link-preview image |
| `app/globals.css` | Colors, spacing variables, mobile rules |
| `components/` | Nav, footer, container and case-study header |
| `public/work/<project>/` | Case study images |
| `public/playground/` | Playground gallery images |

Unknown `/work/<slug>` and `/thinking/<slug>` URLs return a 404 page.

## Adding or updating content

- **New case study:** copy `app/work/spendsense/page.tsx` into a new folder under `app/work/`, put its images in `public/work/<name>/`, then add a card in `app/page.tsx` and an entry in `app/work/page.tsx`.
- **Images:** use JPGs around 1600–2400px wide and under about 400 KB.
- **Resume:** add a public version (no phone number or personal email) at `public/resume.pdf`, then re-enable the commented-out link in `app/about/page.tsx`.
- **Page titles:** each page exports `metadata.title`; the layout adds " · Teresa Yeh".

## Style

Inter for text, Jomhuria for the bracketed `[t]` wordmark, ClashGrotesk (`app/fonts/`) available. Text colors are `#525252` and `#6E6E6E`; keep lighter greys like `#B9B9B9` for decorative elements only, because they're too faint to read as text.
