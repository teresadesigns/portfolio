import type { Pebble, Sample, Tab } from "./engine";

/** Both tabs are 162 pixels high together, so the page does not move when people change the tab. */
export const lanes: Record<Tab, { key: string; name: string; hint: string; size: number }[]> = {
  call: [
    { key: "squeeze", name: "Squeeze", hint: "What the hand does", size: 42 },
    { key: "vibration", name: "Vibration", hint: "What the hand feels, from my Hapticlabs files", size: 78 },
    { key: "light", name: "Light", hint: "What the patient sees", size: 42 },
  ],
  soothe: [
    { key: "squeeze", name: "Squeeze", hint: "What the hand does", size: 36 },
    { key: "vibration", name: "Vibration", hint: "What the hand feels, from my Hapticlabs files", size: 54 },
    { key: "light", name: "Light", hint: "What the patient sees", size: 36 },
    { key: "heat", name: "Warm, cool", hint: "Orange is warmth, blue is cooling", size: 36 },
  ],
};

const tints = { glow: "#e0a800", green: "#1f9d55", orange: "#e07b24" };

/** Draws the last seconds of every track. Now is on the right. */
export function drawTracks(canvas: HTMLCanvasElement, pebble: Pebble) {
  const width = canvas.clientWidth;
  const height = canvas.clientHeight;
  const ctx = canvas.getContext("2d");
  if (!ctx || !width || !height) return;
  const ratio = window.devicePixelRatio || 1;
  if (canvas.width !== Math.round(width * ratio) || canvas.height !== Math.round(height * ratio)) {
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
  }
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  ctx.clearRect(0, 0, width, height);
  if (!pebble.samples.length) return;

  const css = getComputedStyle(canvas);
  const pen = css.getPropertyValue("--accent").trim();
  const text = css.getPropertyValue("--foreground").trim();
  const now = pebble.now();
  const edge = width - 20;
  const limit = edge - 8;
  const perMs = Math.max(edge / 12000, 0.045);
  const x = (t: number) => edge - (now - t) * perMs;
  const from = now - edge / perMs;
  const seen = pebble.samples.filter((s) => s.t >= from - 50);
  ctx.font = `500 16px ${css.fontFamily}`;
  ctx.textBaseline = "alphabetic";

  const area = (value: (s: Sample) => number, top: number, size: number) => {
    ctx.beginPath();
    seen.forEach((s, i) => {
      const y = top + size - value(s) * size;
      if (i) ctx.lineTo(x(s.t), y);
      else {
        ctx.moveTo(x(s.t), top + size);
        ctx.lineTo(x(s.t), y);
      }
    });
    ctx.lineTo(x(seen[seen.length - 1].t), top + size);
    ctx.closePath();
    ctx.fill();
  };

  let top = 0;
  for (const lane of lanes[pebble.status().tab]) {
    const { size } = lane;
    if (lane.key === "squeeze") {
      ctx.fillStyle = pen;
      for (const q of pebble.squeezes) {
        const end = Math.min(q.end, now);
        ctx.fillRect(x(q.start), top + size - 16, Math.max(4, x(end) - x(q.start)), 8);
      }
    } else if (lane.key === "vibration") {
      // Read from the file, one bar every 3 pixels, so no buzz is missed.
      ctx.fillStyle = pen;
      const middle = top + 24 + (size - 32) / 2;
      const step = 3;
      for (let px = edge - (edge % step); px > 0; px -= step) {
        const snap = Math.floor((now - (edge - px) / perMs) / (step / perMs)) * (step / perMs);
        let v = 0;
        for (let t = snap; t < snap + step / perMs; t += 10) v = Math.max(v, pebble.strength(t));
        const bar = Math.max(v * (size - 32), v > 0 ? 2 : 0);
        if (bar) ctx.fillRect(x(snap), middle - bar / 2, 2, bar);
      }
    } else if (lane.key === "light") {
      for (let i = 1; i < seen.length; i++) {
        const s = seen[i];
        if (s.light < 0.02) continue;
        const bar = s.light * (size - 16);
        ctx.fillStyle = tints[s.tint];
        ctx.fillRect(x(seen[i - 1].t), top + size - 8 - bar, x(s.t) - x(seen[i - 1].t) + 0.6, bar);
      }
    } else {
      ctx.fillStyle = "#e07b24";
      area((s) => s.warm, top + 8, size - 16);
      ctx.fillStyle = "#4a90d9";
      area((s) => s.cool, top + 8, size - 16);
    }

    ctx.fillStyle = text;
    let free = -Infinity;
    for (const l of pebble.labels) {
      if (l.lane !== lane.key) continue;
      // A label stays whole. It leaves when most of its own mark is gone, and it stops before the line for now.
      const wide = ctx.measureText(l.text).width;
      if (x(l.end) < wide / 2) continue;
      const at = Math.max(0, free, Math.min(x(l.t), limit - wide));
      if (at + wide > limit + 1) continue;
      ctx.fillText(l.text, at, top + 17);
      free = at + wide + 12;
    }
    top += size;
  }

  ctx.fillStyle = pen;
  ctx.fillRect(edge, 0, 2, height);
}
