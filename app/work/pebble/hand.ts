import type { Tint } from "./engine";

// The hand that closes around the Pebble. Fourteen pictures made in Blender, from almost open to closed.
// The open hand is the photo itself, so nothing is drawn when the hand is open.

const FRAMES = 14;

const TINTS: Record<Tint, [number, number, number]> = { glow: [255, 214, 120], green: [60, 224, 116], orange: [255, 146, 36] };
const STIFF = 21; // how fast the hand follows, about a quarter of a second

export class Hand {
  private frames: ImageBitmap[] = [];
  private glows: Partial<Record<Tint, HTMLCanvasElement>> = {};
  private loading = false;
  private at = 0;
  private speed = 0;
  private goal = 0;
  private last = 0;
  private drawn = "";

  /** Get the pictures when the demo is close to the screen. Until then, and if it fails, the photo stays open. */
  async load(width: number) {
    if (this.loading) return;
    this.loading = true;
    try {
      const size = { resizeWidth: Math.min(1280, Math.max(640, Math.round(width))), resizeQuality: "high" as const };
      const folder = width <= 780 ? "closing/small" : "closing";
      const get = async (name: string | number, options?: ImageBitmapOptions) => {
        const r = await fetch(`/work/pebble/${typeof name === "number" ? folder : "closing"}/${name}.webp`, { priority: "low" });
        if (!r.ok) throw new Error(`${name} did not load`);
        return createImageBitmap(await r.blob(), options);
      };
      const [glow, ...frames] = await Promise.all([get("glow"), ...Array.from({ length: FRAMES }, (_, i) => get(i + 1, size))]);
      for (const tint of Object.keys(TINTS) as Tint[]) this.glows[tint] = colored(glow, TINTS[tint]);
      this.frames = frames;
    } catch {
      this.loading = false;
    }
  }

  get ready() {
    return this.frames.length > 0;
  }

  /** How closed the hand is, from 0 to 1. */
  get closed() {
    return this.ready ? this.at : 0;
  }

  /** Close or open. It can change its mind at any point and keeps its speed. */
  to(closed: boolean, jump = false) {
    this.goal = closed ? 1 : 0;
    if (jump) {
      this.at = this.goal;
      this.speed = 0;
    }
  }

  get moving() {
    return this.ready && (this.at !== this.goal || this.speed !== 0);
  }

  step(now: number) {
    const dt = Math.min(0.05, this.last ? (now - this.last) / 1000 : 1 / 60);
    this.last = this.moving ? now : 0;
    if (!this.moving) return;
    // A spring that does not bounce.
    const x = this.at - this.goal;
    const b = this.speed + STIFF * x;
    const e = Math.exp(-STIFF * dt);
    this.at = this.goal + (x + b * dt) * e;
    this.speed = (this.speed - STIFF * b * dt) * e;
    if (Math.abs(this.at - this.goal) < 0.004 && Math.abs(this.speed) < 0.08) {
      this.at = this.goal;
      this.speed = 0;
      this.last = 0;
    }
  }

  draw(canvas: HTMLCanvasElement, light: number, tint: Tint) {
    if (!this.ready) return;
    const f = Math.max(0, Math.min(1, this.at)) * FRAMES;
    const glow = Math.max(0, this.at * 2 - 1) * light;
    const key = `${f.toFixed(2)} ${glow.toFixed(2)} ${tint}`;
    if (key === this.drawn) return;
    this.drawn = key;
    const { width, height } = this.frames[0];
    if (canvas.width !== width) {
      canvas.width = width;
      canvas.height = height;
    }
    const c = canvas.getContext("2d")!;
    c.clearRect(0, 0, width, height);
    const i = Math.floor(f);
    const between = f - i;
    if (i > 0) c.drawImage(this.frames[i - 1], 0, 0);
    if (between > 0.01 && i < FRAMES) {
      c.globalAlpha = between;
      c.drawImage(this.frames[i], 0, 0);
      c.globalAlpha = 1;
    }
    const g = this.glows[tint];
    if (glow > 0.01 && g) {
      c.globalCompositeOperation = "screen";
      c.globalAlpha = Math.min(1, glow);
      c.drawImage(g, 0, 0, width, height);
      c.globalAlpha = 1;
      c.globalCompositeOperation = "source-over";
    }
  }
}

// The glow is a gray picture. This gives it the light’s color, and almost white where it is brightest.
function colored(glow: ImageBitmap, [r, g, b]: [number, number, number]) {
  const canvas = document.createElement("canvas");
  canvas.width = glow.width;
  canvas.height = glow.height;
  const c = canvas.getContext("2d")!;
  c.drawImage(glow, 0, 0);
  const image = c.getImageData(0, 0, glow.width, glow.height);
  const d = image.data;
  for (let i = 0; i < d.length; i += 4) {
    const v = d[i] / 255;
    const white = Math.max(0, v - 0.75) * 3;
    d[i] = v * (r + (255 - r) * white);
    d[i + 1] = v * (g + (255 - g) * white);
    d[i + 2] = v * (b + (255 - b) * white);
  }
  c.putImageData(image, 0, 0);
  return canvas;
}
