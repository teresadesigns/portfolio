import { STEP, vibrations } from "./vibrations";
import { playSound } from "./sound";

// How Pebble answers a squeeze. The timing comes from Teresa's own prototype.
const CALL_MS = 5050;
const SOOTHE_MS = 2000;

export type Tab = "call" | "soothe";
export type Call = "idle" | "early" | "sent" | "waiting" | "coming";
/** 0 off, 1 warmth, 2 cooling, 3 breathing light */
export type Mode = 0 | 1 | 2 | 3;
export type Tint = "glow" | "green" | "orange";
/** `ready` means the hold was long enough for soothing, so the hand can let go. */
export type Status = { tab: Tab; call: Call; mode: Mode; exam: boolean; pressed: boolean; ready: boolean };
export type Sample = { t: number; vibration: number; light: number; tint: Tint; warm: number; cool: number; pressed: boolean };
export type Label = { t: number; end: number; text: string; lane: "squeeze" | "vibration" };

type Clip = { name: string; start: number; end: number; stop: () => void };
type Blink = { start: number; on: [number, number][]; tint: Tint };

const names: Record<string, string> = {
  request: "Calling",
  notyet: "Not yet",
  coming: "Coming",
  on: "On",
  off: "Off",
  warmth: "Warmth",
  cooling: "Cooling",
  breathing: "Breathing light",
};
const modeSounds = ["", "warmth", "cooling", "breathing"];
const KEEP_MS = 14000;
const lengthOf = (name: string) => vibrations[name].length * STEP;

/** When a vibration is on, so a light can blink in step with it. */
function beats(name: string): [number, number][] {
  const out: [number, number][] = [];
  let from = -1;
  [...vibrations[name], 0].forEach((v, i) => {
    if (v > 5 && from < 0) from = i * STEP;
    if (v <= 5 && from >= 0) {
      out.push([from, i * STEP]);
      from = -1;
    }
  });
  return out;
}

const smooth = (x: number) => x * x * (3 - 2 * x);
const toward = (from: number, to: number, step: number) => (to > from ? Math.min(to, from + step) : Math.max(to, from - step));

export class Pebble {
  samples: Sample[] = [];
  labels: Label[] = [];
  squeezes: { start: number; end: number }[] = [];

  private onChange = () => {};
  private onWake = () => {};
  private state: Status = { tab: "call", call: "idle", mode: 0, exam: false, pressed: false, ready: false };
  private clips: Clip[] = [];
  private blinks: Blink[] = [];
  private timers: { at: number; run: () => void }[] = [];
  private request: Clip | null = null;
  /** A press while a call is on its way. The hand closes, and nothing else happens. */
  private extra = false;
  private pressedAt = 0;
  private lastShort = -Infinity;
  private swellAt = -Infinity;
  private fade = { at: -Infinity, from: 0 };
  private breathAt = 0;
  private warm = 0;
  private cool = 0;
  private lastTick = 0;
  // The clock stops when nothing is happening, so the tracks stay on screen to read.
  private clock = 0;
  private runningSince: number | null = null;

  /** The page asks to hear about every change, and when to start drawing. */
  connect(onChange: () => void, onWake: () => void) {
    this.onChange = onChange;
    this.onWake = onWake;
  }

  now() {
    return this.runningSince === null ? this.clock : this.clock + performance.now() - this.runningSince;
  }

  status() {
    return this.state;
  }

  start() {
    if (this.runningSince === null) this.runningSince = performance.now();
  }

  pause() {
    this.clock = this.now();
    this.runningSince = null;
  }

  /** Leaving the page or scrolling away. Everything goes quiet. */
  halt() {
    if (this.state.pressed) this.cancel();
    this.clips.forEach((c) => c.stop());
    this.pause();
  }

  reset(tab: Tab) {
    this.clips.forEach((c) => c.stop());
    this.samples = [];
    this.labels = [];
    this.squeezes = [];
    this.clips = [];
    this.blinks = [];
    this.timers = [];
    this.request = null;
    this.extra = false;
    this.lastShort = this.swellAt = -Infinity;
    this.fade = { at: -Infinity, from: 0 };
    this.warm = this.cool = 0;
    this.set({ tab, call: "idle", mode: 0, exam: false, pressed: false, ready: false });
    this.onWake();
  }

  press() {
    if (this.state.pressed) return;
    this.onWake();
    this.pressedAt = this.now();
    this.squeezes.push({ start: this.pressedAt, end: Infinity });
    if (this.state.tab === "soothe") return this.set({ pressed: true });
    this.extra = this.state.call === "sent";
    if (this.extra) return this.set({ pressed: true });
    this.request = this.play("request");
    this.set({ pressed: true, call: this.state.call === "waiting" ? "waiting" : "idle" });
  }

  release() {
    if (!this.state.pressed) return;
    const t = this.now();
    const held = t - this.pressedAt;
    this.squeezes[this.squeezes.length - 1].end = t;
    if (held >= 500) this.labels.push({ t: this.pressedAt, end: t, text: `${(held / 1000).toFixed(1)} seconds`, lane: "squeeze" });

    if (this.state.tab === "call") {
      const request = this.request;
      this.request = null;
      this.set({ pressed: false });
      if (!request) return;
      if (held >= CALL_MS) return this.callSent(); // The page was too slow to draw the last moment.
      this.end(request);
      if (this.state.call === "idle" && held >= 300) this.set({ call: "early" });
      return;
    }

    if (held >= SOOTHE_MS) {
      this.lastShort = -Infinity;
      this.set({ pressed: false });
      // "Now let go." stays until soothing changes, so the first message does not come back for a moment.
      this.later(60, () => {
        if (this.state.mode) this.turnOff();
        else this.turnOn();
        this.set({ ready: false });
      });
      return;
    }
    this.set({ pressed: false, ready: false });
    if (held < 500) {
      if (t - this.lastShort < 700) {
        this.labels.push({ t: this.squeezes.at(-2)?.start ?? this.lastShort - 100, end: t, text: "Two squeezes", lane: "squeeze" });
        this.lastShort = -Infinity;
        if (this.state.mode) this.later(60, () => this.nextMode());
      } else {
        this.lastShort = t;
      }
    }
  }

  /** The browser took the press away, for example to scroll. */
  cancel() {
    if (!this.state.pressed) return;
    if (this.request) this.end(this.request);
    this.request = null;
    this.squeezes[this.squeezes.length - 1].end = this.now();
    this.set({ pressed: false, ready: false });
  }

  setExam(exam: boolean) {
    this.onWake();
    this.set({ exam });
    if (!exam && this.state.call === "waiting") this.later(300, () => this.accept());
  }

  /** How strong the vibration is at a moment, 0 to 1. */
  strength(t: number) {
    let v = 0;
    for (const c of this.clips) {
      if (t >= c.start && t < c.end) v = Math.max(v, (vibrations[c.name][Math.floor((t - c.start) / STEP)] ?? 0) / 100);
    }
    return v;
  }

  held() {
    if (!this.state.pressed || this.extra) return 0;
    return Math.min(1, (this.now() - this.pressedAt) / (this.state.tab === "call" ? CALL_MS : SOOTHE_MS));
  }

  tick(): Sample {
    const t = this.now();
    const dt = Math.min(100, Math.max(0, t - this.lastTick));
    this.lastTick = t;
    this.timers.sort((a, b) => a.at - b.at);
    while (this.timers[0]?.at <= t) this.timers.shift()!.run();

    if (this.request && this.state.pressed && t - this.pressedAt >= CALL_MS) {
      this.request = null;
      this.callSent();
    }

    if (this.state.tab === "soothe" && this.state.pressed && !this.state.ready && t - this.pressedAt >= SOOTHE_MS) this.set({ ready: true });

    const { mode, pressed } = this.state;
    this.warm = toward(this.warm, mode === 1 ? 1 : 0, dt / 3000);
    this.cool = toward(this.cool, mode === 2 ? 1 : 0, dt / 3000);

    const [light, tint] = this.light(t);
    const sample = { t, vibration: this.strength(t), light, tint, warm: this.warm, cool: this.cool, pressed };
    this.samples.push(sample);
    const old = t - KEEP_MS;
    while (this.samples[0].t < old) this.samples.shift();
    this.labels = this.labels.filter((l) => l.end > old);
    this.squeezes = this.squeezes.filter((q) => q.end > old);
    this.clips = this.clips.filter((c) => c.end > old);
    this.blinks = this.blinks.filter((b) => b.start > old);
    return sample;
  }

  busy() {
    const t = this.now();
    return (
      this.state.pressed ||
      this.state.mode > 0 ||
      this.timers.length > 0 ||
      this.warm > 0 ||
      this.cool > 0 ||
      t - this.fade.at < 900 ||
      t - this.lastShort < 800 ||
      this.clips.some((c) => t < c.end + 400) ||
      this.blinks.some((b) => t < b.start + 700)
    );
  }

  private set(next: Partial<Status>) {
    this.state = { ...this.state, ...next };
    this.onChange();
  }

  private later(ms: number, run: () => void) {
    this.timers.push({ at: this.now() + ms, run });
  }

  private play(name: string) {
    const start = this.now();
    const clip = { name, start, end: start + lengthOf(name), stop: playSound(name) };
    this.clips.push(clip);
    this.labels.push({ t: start, end: clip.end, text: names[name], lane: "vibration" });
    if (name === "notyet") this.blinks.push({ start, on: beats(name), tint: "orange" });
    if (name === "coming") this.blinks.push({ start, on: beats(name), tint: "green" });
    // Phones that can vibrate will do it for real.
    navigator.vibrate?.(beats(name).flatMap(([from, to], i, all) => [to - from, (all[i + 1]?.[0] ?? to) - to]));
    return clip;
  }

  private end(clip: Clip) {
    clip.end = Math.min(clip.end, this.now());
    clip.stop();
    navigator.vibrate?.(0);
  }

  /** Two quick green blinks. Pebble understood the squeeze. */
  private gotIt() {
    this.blinks.push({ start: this.now(), on: [[0, 110], [220, 330]], tint: "green" });
  }

  private callSent() {
    if (this.state.call === "waiting") return this.later(400, () => this.play("notyet"));
    this.gotIt();
    this.set({ call: "sent" });
    if (this.state.exam) {
      this.later(900, () => {
        this.set({ call: "waiting" });
        this.play("notyet");
        if (!this.state.exam) this.later(1700, () => this.accept());
      });
    } else {
      this.later(2000, () => this.accept());
    }
  }

  private accept() {
    if (this.state.call === "coming") return;
    this.set({ call: "coming" });
    this.play("coming");
  }

  private turnOn() {
    this.swellAt = this.now();
    this.play("on");
    this.gotIt();
    this.set({ mode: 1 });
  }

  private turnOff() {
    this.fadeOut();
    this.play("off");
    this.gotIt();
    this.set({ mode: 0 });
  }

  private nextMode() {
    const next = (this.state.mode >= 3 ? 1 : this.state.mode + 1) as Mode;
    this.play(modeSounds[next]);
    this.gotIt();
    this.later(lengthOf(modeSounds[next]) + 300, () => {
      if (!this.state.mode) return;
      if (this.state.mode === 3) this.fadeOut();
      if (next === 3) this.breathAt = this.now();
      this.set({ mode: next });
    });
  }

  private fadeOut() {
    const t = this.now();
    this.fade = { at: t, from: this.light(t)[0] };
  }

  private light(t: number): [number, Tint] {
    for (const b of this.blinks) {
      const d = t - b.start;
      if (d < 0 || d > b.on[b.on.length - 1][1]) continue;
      return [b.on.some(([from, to]) => d >= from && d < to) ? 1 : 0, b.tint];
    }
    let v = 0;
    if (this.state.mode === 3) {
      const p = (t - this.breathAt) % 10250;
      v = 0.1 + 0.5 * (p < 4250 ? smooth(p / 4250) : 1 - smooth((p - 4250) / 6000));
    }
    const swell = t - this.swellAt;
    if (swell < 1600) v = Math.max(v, swell < 400 ? swell / 800 : 0.5 * (1 - (swell - 400) / 1200));
    const fade = t - this.fade.at;
    if (fade < 800) v = Math.max(v, this.fade.from * (1 - fade / 800));
    return [v, "glow"];
  }
}
