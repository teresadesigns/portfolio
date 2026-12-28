import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { project, titleLines, type Tone } from "@/lib/projects";

export const ogSize = { width: 1200, height: 630 };

const INK = "#1c1d20";
const tones: Record<Tone, string> = { blue: "#1f49b8", yellow: "#f6dc45", peach: "#f0b8a0", sky: "#dbe6fd", lilac: "#dacff2" };

// This copy of the font has no kerning. The card maker draws kerning but does not measure it, and that left gaps between words.
async function options() {
  const data = await readFile(join(process.cwd(), "assets/HankenGrotesk-500.ttf"));
  return { ...ogSize, fonts: [{ name: "Hanken", data, weight: 500 as const, style: "normal" as const }] };
}

/** What a screen reader says for a share card. */
export const cardAlt = (href: string) => `${project(href).title}. A case study by Teresa Yeh.`;

// Share card for a case study: the title on the project’s own color, like the top of its page.
export const caseStudyCard = (href: string) => card(project(href));

/** A title on a color, with Teresa’s name under it. */
export async function card(p: { title: string; what: string; tone: Tone }) {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "64px 72px", fontFamily: "Hanken", background: tones[p.tone], color: p.tone === "blue" ? "#fff" : INK }}>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 82, lineHeight: 1.04, letterSpacing: -3, maxWidth: 1020 }}>
          {titleLines(p.title).map((line) => <div key={line} style={{ display: "block", textWrap: "balance" }}>{line}</div>)}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 8, fontSize: 30, letterSpacing: -0.4 }}>
          <div style={{ display: "flex" }}>Teresa Yeh</div>
          <div style={{ display: "flex" }}>{p.what}</div>
        </div>
      </div>
    ),
    await options(),
  );
}

// Share card for the site: the sentence and the three walls from the homepage.
export async function homeCard() {
  const walls: [Tone, number][] = [["blue", 230], ["yellow", 172], ["peach", 204]];
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "60px 72px 0", fontFamily: "Hanken", background: "#fff", color: INK }}>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "block", textWrap: "balance", fontSize: 66, lineHeight: 1.06, letterSpacing: -2.4, maxWidth: 1040 }}>
            Teresa Yeh studies what stands between people and the support they need.
          </div>
          <div style={{ display: "flex", marginTop: 24, fontSize: 30 }}>UX researcher in healthcare and behavior change</div>
        </div>
        <div style={{ display: "flex", alignItems: "flex-end", gap: 24 }}>
          {walls.map(([tone, height]) => <div key={tone} style={{ display: "flex", flex: 1, height, background: tones[tone] }} />)}
        </div>
      </div>
    ),
    await options(),
  );
}
