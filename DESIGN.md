# Design

How teresayeh.xyz looks and why. Read this before you change anything people can see. The values live in `app/styles/tokens.css`.

## The idea

Teresa studies what stands between people and the support they need. The site shows that sentence as a drawing. Three colored walls stand on one line, between "people" and "the support they need". Each wall is a real project, and its color follows people into that project.

About shares the thesis blue. Reading uses yellow for years and highlights.

## The homepage

The styles are in `app/styles/home.css`. Every part after the opening has a name and its own ground. The names are medium, 144px on a computer and 56px on a phone (`--name`), with room under them. Only “Playground” is as wide as the page. Teresa found four giant names too pushing.

| Part | Ground | What belongs to the name |
| --- | --- | --- |
| Work | page | the five projects in an even grid |
| Thoughts | yellow | one white paper with the essay |
| Reading | light blue | two white papers with passages Teresa highlighted |
| Playground | page | the rolling row, from edge to edge |
| The end and the footer | pen blue | “Still curious?” and “Let’s connect” |

- The whole word shows. On a computer, the essay starts next to “Thoughts”. The rolling pictures stand in front of “Playground”, and half of its tails show, or the y looks like a v.
- The yellow turns into the light blue slowly, from the middle of Thoughts to the middle of Reading. Teresa chose this, and it is the only gradient on the site.
- The yellow and blue grounds and the white papers stay the same in dark mode.
- In Work, pictures in a row have the same height, and titles, roles and results start on the same lines. No tiles of different heights. Teresa tried a mosaic with round tiles and found it too messy. On a phone each project is one plain block. The picture goes to both edges of the screen, and under it are only the title and the gray role. The result line stays on tablets and computers.
- Under a project comes the title, then Teresa’s role with the method and the number of people in bold, then what came out of it. Recruiters look for the role first.
- Every part has a lot of empty room around it, `--air` in `home.css`, 128 to 176px on a computer and 104px on a phone. Teresa wants the page calm, not like a shop. The dark strip starts just below the first screen, and its black goes 28px above and below the photos, 20px on a phone.
- The fourth wall in the opening is empty, with a dashed lilac outline. It asks “What’s in your users’ way?”, and a click writes to Teresa. It stands for the reader’s next problem, never for their team, because the walls are what is in the way. It does not come down. On a phone the four walls lie down and come from the left and the right edge in turn, a zigzag between “people” and “support”. There the first line is the largest, and “people” and “and the support they need” are one smaller size. The quotes in the walls are 20px on a computer, about 3 words on a line, and the project names 14px. Under the drawing are the role, large, and two short lines of at most 8 words.
- The dark strip under the opening is about Teresa as a person, with small photos and short sentences. Every sentence is also on About or in a project. To add a photo, put a 264px high picture in `public/strip/` and a line in `components/strip.tsx`.
- The signature in the footer goes to the homepage, on every page.

## Color

| Project | Name | Panel | Text on it |
| --- | --- | --- | --- |
| The Adoption Gap (thesis) | `blue` | `#1f49b8` | white |
| Mental wellness platform in Kenya | `yellow` | `#f6dc45` | ink |
| SpendSense | `peach` | `#f0b8a0` | ink |
| Pebble | `sky` | `#dbe6fd` | ink |
| Notion study | `lilac` | `#dacff2` | ink |

- Put `data-tone="yellow"` on an element, and everything inside can use `--tone`, `--on`, `--fill` and `--band`. The mix uses `--tint`.
- Carry each color through the homepage, Work list, case study, next project and share image. Use pale bands for section titles and full color for selected quotes, charts and phone panels.
- Everything else is paper, ink, one muted gray, one line color, and blue pen (`--accent`) for links and drawings.
- Dark mode changes paper and ink. The project colors stay the same, because people have to recognize them.
- Aim for a contrast of at least 4.5 to 1.

## Type

Hanken Grotesk everywhere. Weight 400 for text, 500 for titles, 600 for small labels.

| Token | Size | Used for |
| --- | --- | --- |
| `--title-xxl` | 40 to 73 | The title of a list page |
| `--title-xl` | 36 to 58 | Case study titles and homepage section headings |
| `--title-l` | 30 to 46 | Homepage feature quotes and next project titles |
| `--title-m` | 25 to 35 | The title of a numbered part |
| `--title-s` | 22 to 26 | Lead sentences, project titles, findings |
| `--title-xs` | 20 | Small titles inside a part |
| `--text` | 18 | Text |
| `--text-s` | 16 | Captions, labels, facts. Small previews and the homepage walls use smaller labels |

Big type is tight (-0.035em) and text is normal. Keep body paragraphs and captions within 42em. The homepage opening uses 5.87cqw on desktop and 8.6cqw up to 52px through 860px, with larger type for “people” and “support”. Featured quotes use 30 to 60px.

## Space

Use 4, 8, 12, 16, 20, 24, 32, 48 and 64, and `--part` (72 to 104) between the parts of a page. Things that belong together sit closer than things that don't.

| Between | Space |
| --- | --- |
| Two parts of a page | `--part` |
| A part title and what follows | 32 |
| The lead sentence and the text | 24 |
| Two paragraphs | 16 |
| A small title and the title before it | 48 |
| A small title and its text | 12, or 8 in “In short” |
| A picture and its caption | 12 |

Content tops out at 1240px with a minimum of 24px on either side.

## A case study

`CaseStudy` in `components/case-study.tsx` makes the frame. `components/parts.tsx` has the parts.

1. The top, in the project's color, with the title, two or three sentences and one project image. If a project can be tried, the demo goes here.
2. Up to four numbers, then the role, the team and the time.
3. "In short", the whole project in three or four answers.
4. Numbered parts. The number sits right next to the title, and the content aligns with the title. At 600px and below it uses the full width. The title says the finding in plain words. The first sentence is bigger and says the main point.
5. Use a full-color panel to emphasize a quote or demo. SpendSense also uses panels to group screens.
6. The next project, waiting in its own color.

The outline on the left uses the `short` name of each part. Aim for two or three words. About uses short first-person phrases.

## An essay

`app/styles/essay.css`. The text is a 680px column in the middle of the page, and the name of a part is on its left. Tablets and phones have one column. The site calls this section “Thoughts”. It has the same outline on the left edge as every other page. What it is about is a gray subtitle under the title, here and on the homepage card. The date and the reading time are small plain text, not tags in a pill. Text is 20px, and the first quote is the only big one. The AI Use Disclosure closes the page under a short line, like a footnote. No color, no box.

## Pictures and charts

- Use real screens, sketches, notes and photos. The thesis cover is a labeled stock photo. Nothing is cropped if people need to read it.
- Charts look like blue pen, filled with the project's color. The numbers are written out, so nothing depends on color.
- People in a chart are small drawn people, one for each participant.
- Arrows come from `components/arrow.tsx`. The font has none, so a typed arrow looks different on every computer.
- A project title goes through `ProjectTitle`, so the part after a colon always starts on a new line.

## Motion

- A hover changes a color in 150ms. Pictures never move on hover. The walls on the homepage are the one exception, they come down when the mouse is on them.
- A press gives a little (`scale(0.985)` for pictures, `0.97` for buttons) in 160ms.
- When the large “Work” is gone, a small “Work” stays at the top of the screen until the projects end. The other names scroll away.
- The dark strip moves at about 48px per second. It stops under a mouse and for the keyboard, and opens About. With reduced motion it stands still and people can push it sideways.
- “Let’s connect” is the one filled button on the site. It is at the end of the homepage and on the empty wall, lilac there and black on hover. Its words are 20px, with square corners, white on the blue ground and black on hover.
- An email link also copies the address and says so, because without a mail app it does nothing.
- The walls and the transition from a tile into its page take 300ms. Keep other interface transitions shorter.
- An opened Playground piece shows one big picture with the story, then more pictures in rows of the same height (`more` in `lib/playground.ts`). Show the steps and the real result, like the printed T-shirts. No photos from other people, no characters from films, no faces of students.
- The Playground row moves at 60px per second, one pixel a frame. A mouse or a finger on it and keyboard focus hold it. The arrows, the bar and a sideways swipe stop it. The Playground page has a Pause and Play button, and the homepage has none. It stands still for visitors who prefer reduced motion. Keep the static grid available.
- Hovers are only for a real mouse, and reduced motion turns the movement off.

## Words

Teresa's own voice. Simple English, short sentences, first person, commas and periods. No dashes in sentences, no big claims, and every number and quote comes from the study. When something is not known, the page says so.

## What we don't do

Decorative shadows, rounded cards, gray boxes, gradients, pill tags, decorative icons, brackets outside the `[t]` logo, "Read more" buttons, text hidden behind a click, pictures that jump, a second typeface.
