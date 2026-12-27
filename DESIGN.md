# Design

How teresayeh.xyz looks and why. Read this before you change anything people can see. The values live in `app/styles/tokens.css`.

## The idea

Teresa studies what stands between people and the support they need. The site shows that sentence as a drawing. Three colored walls stand on one line, between "people" and "the support they need". Each wall is a real project, and its color follows people into that project.

So color is never decoration here. It always means a project.

## Color

| Project | Name | Panel | Text on it |
| --- | --- | --- | --- |
| The Adoption Gap (thesis) | `blue` | `#1f49b8` | white |
| Mental wellness platform in Kenya | `yellow` | `#f6dc45` | ink |
| SpendSense | `peach` | `#f0b8a0` | ink |
| Pebble | `sky` | `#dbe6fd` | ink |
| Notion study | `lilac` | `#dacff2` | ink |

- Put `data-tone="yellow"` on an element, and everything inside can use `--tone`, `--on` and `--tint`.
- A project's color is in four places. The wall or panel on the homepage, the top of the case study, the pale band behind each part title, and the marks in its charts.
- Everything else is paper, ink, one muted gray, one line color, and blue pen (`--accent`) for links and drawings.
- Dark mode changes paper and ink. The project colors stay the same, because people have to recognize them.
- Every text has a contrast of at least 4.5 to 1.

## Type

Hanken Grotesk everywhere. Weight 400 for text, 500 for titles, 600 for small labels.

| Token | Size | Used for |
| --- | --- | --- |
| `--title-xxl` | 40 to 73 | The opening sentence, the title of a list page |
| `--title-xl` | 36 to 58 | The title of a case study |
| `--title-l` | 30 to 46 | Parts of the homepage, big quotes |
| `--title-m` | 25 to 35 | The title of a numbered part |
| `--title-s` | 22 to 27 | Lead sentences, project titles, findings |
| `--title-xs` | 20 | Small titles inside a part |
| `--text` | 18 | Text |
| `--text-s` | 16 | Captions, labels, facts. Nothing is smaller than this, except words inside a drawing |

Big type is tight (-0.035em) and text is normal. A line of text is never longer than 42em.

## Space

Only 4, 8, 12, 16, 24, 32, 48 and 64, and `--part` (72 to 104) between the parts of a page. Things that belong together sit closer than things that don't.

| Between | Space |
| --- | --- |
| Two parts of a page | `--part` |
| A part title and what follows | 32 |
| The lead sentence and the text | 24 |
| Two paragraphs | 16 |
| A small title and the title before it | 48 |
| A small title and its text | 12 |
| A picture and its caption | 12 |

The page is 1240 wide with 24 at the sides.

## A case study

`CaseStudy` in `components/case-study.tsx` makes the frame. `components/parts.tsx` has the parts.

1. The top, in the project's color, with the title, two or three sentences and one real picture. If a project can be tried, the demo goes here.
2. Up to four numbers, then the role, the team and the time.
3. "In short", the whole project in three or four answers.
4. Numbered parts. The number sits right next to the title, and everything under it starts where the title starts. The title says the finding in plain words. The first sentence is bigger and says the main point.
5. At most one loud moment on a page, a quote or a chart in the full color.
6. The next project, waiting in its own color.

The outline on the left uses the `short` name of each part. Two or three words at most.

## Pictures and charts

- Real work only. Screens, sketches, sticky notes, photos. Nothing is cropped if people need to read it.
- Charts look like blue pen, filled with the project's color. The numbers are written out, so nothing depends on color.
- People in a chart are small drawn people, one for each participant.

## Motion

- A hover changes a color in 150ms. Pictures never move on hover. The walls on the homepage are the one exception, they come down when the mouse is on them.
- A press gives a little (`scale(0.985)` for pictures, `0.97` for buttons) in 160ms.
- Everything else is under 300ms and eases out. The only longer one is the panel that opens from a tile into its page.
- Hovers are only for a real mouse, and reduced motion turns the movement off.

## Words

Teresa's own voice. Simple English, short sentences, first person, commas and periods. No dashes in sentences, no big claims, and every number and quote comes from the study. When something is not known, the page says so.

## What we don't do

Shadows, rounded cards, gray boxes, gradients, pill tags, decorative icons, brackets outside the `[t]` logo, "Read more" buttons, text hidden behind a click, pictures that jump, a second typeface.
