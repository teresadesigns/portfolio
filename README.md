# teresayeh.xyz

The portfolio of Teresa Yeh, UX researcher in healthcare and behavior change. Live at **[www.teresayeh.xyz](https://www.teresayeh.xyz)**.

Built with Next.js 16 (App Router), React 19, TypeScript and plain CSS. No UI or style libraries. Vercel deploys every push to `main`.

## Run it

```bash
pnpm install
pnpm dev        # http://localhost:3000
```

Before a push:

```bash
pnpm check      # types, lint and build
```

## Where things are

| Path | What it is |
| --- | --- |
| `DESIGN.md` | How the site looks and why. Read it before you change something people can see |
| `lib/projects.ts` | Every project, in the order the site shows them. The homepage, the Work page, the tops of the case studies, search data and the copies for AI tools all read from here |
| `app/page.tsx` | Homepage |
| `app/work/<project>/` | One folder for each case study, with its text and its own charts |
| `app/work/pebble/` | Also has the live demo. `engine.ts` decides what Pebble does, `hand.ts` draws the closing hand, `tracks.ts` draws the lines under it and `sound.ts` plays the vibrations |
| `app/writing/voice-id/` | The essay. `essay.ts` has its title and date. The words are Teresa's own, so change them only when Teresa asks |
| `app/about/`, `app/playground/`, `app/reading/` | The other pages. Reading comes from Teresa's public list on Curius, and it updates every 6 hours |
| `lib/playground.ts` | Every Playground piece. The homepage row, the Playground page and its text copy all read from here |
| `components/sticky-title.tsx` | The title “Work” on the homepage, which stays at the top while people scroll |
| `components/email.tsx` | The email link. A click also copies the address |
| `components/gallery.tsx` | The moving row, the grid and the viewer |
| `components/case-study.tsx` | The frame of a case study |
| `components/parts.tsx` | The parts of a case study: `Section`, `InShort`, `Rows`, `Steps`, `Figure`, `Quote` |
| `components/figures.tsx` | Small charts and findings |
| `components/pictures.tsx` | The one picture of each project, shared by every page |
| `app/styles/` | The styles, one file for each part of the site. Colors, sizes and speeds are in `tokens.css` |
| `lib/seo.tsx` | Page titles, share data and structured data |
| `lib/markdown.ts`, `lib/llms.ts` | Text copies of the site for AI tools, made from the same pages. `/llms.txt`, `/llms-full.txt`, and `.md` after a case study, essay, About or Playground address |
| `lib/og.tsx` | The pictures people see when they share a link |
| `lib/curius.ts` | Gets the reading list, and decides what stays off the site |

## Add a case study

1. Add the project to `lib/projects.ts`. For a new color, update `Tone`, the light and both dark palettes in `app/styles/tokens.css`, and the share palette in `lib/og.tsx`.
2. Put its pictures in `public/work/<name>/`, and its one main picture in `components/pictures.tsx`.
3. Copy `app/work/notion/` to a new folder and write the page with the shared parts. Update the project path in both `page.tsx` and `opengraph-image.tsx`.
4. Add it to `lib/markdown-pages.tsx`.
5. Update the count and summary in the metadata and introduction in `app/work/page.tsx`. Check the homepage, Work list, sitemap and text copies.

## Pictures and files

- Use WebP, not wider than twice its largest display width.
- `public/resume.pdf` is the public resume, with no phone number or address. Replace it only with a file that has none either.
- An unknown `/work/<name>` address shows the 404 page.
