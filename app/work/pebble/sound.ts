// Plays the vibration files as sound. The browser only allows sound after a tap or a key press,
// so nothing is set up before that.
let context: AudioContext | null = null;
let soundOn = true;
const files = new Map<string, Promise<ArrayBuffer>>();
const ready = new Map<string, AudioBuffer>();
const playing = new Set<() => void>();
const listeners = new Set<() => void>();

const early = ["request", "notyet", "coming", "on", "off", "warmth", "cooling", "breathing"];
// Only a graph further down plays this one, so it waits for the first tap.
const later = ["breath"];

/** Downloads the files early, so the first squeeze is not late. */
export function loadSounds(names = early) {
  for (const name of names) {
    if (files.has(name)) continue;
    const file = fetch(`/work/pebble/sounds/${name}.wav`, { priority: "low" }).then((r) => r.arrayBuffer());
    file.catch(() => files.delete(name));
    files.set(name, file);
  }
}

export function unlockSound() {
  loadSounds([...early, ...later]);
  if (!context) {
    try {
      context = new AudioContext();
    } catch {
      return;
    }
    const ctx = context;
    for (const [name, file] of files) {
      file
        .then((data) => ctx.decodeAudioData(data.slice(0)))
        .then((buffer) => ready.set(name, buffer))
        .catch(() => {});
    }
  }
  if (context.state !== "running") context.resume().catch(() => {});
}

/** Plays one vibration and returns a function that stops it. */
export function playSound(name: string): () => void {
  if (!soundOn) return () => {};
  const asked = performance.now();
  let stopped = false;
  let end = () => {};
  const stop = () => {
    stopped = true;
    playing.delete(stop);
    end();
  };
  playing.add(stop);

  const begin = () => {
    if (stopped) return;
    const buffer = ready.get(name);
    const late = (performance.now() - asked) / 1000;
    if (!buffer || !context) {
      if (late < 2) setTimeout(begin, 20);
      else playing.delete(stop);
      return;
    }
    if (late >= buffer.duration) return stop();
    const source = context.createBufferSource();
    const volume = context.createGain();
    source.buffer = buffer;
    volume.gain.value = 0.8;
    source.connect(volume).connect(context.destination);
    source.onended = () => playing.delete(stop);
    source.start(0, late);
    end = () => {
      if (!context) return;
      // A very short fade, so letting go does not click.
      volume.gain.setTargetAtTime(0, context.currentTime, 0.012);
      source.stop(context.currentTime + 0.08);
    };
  };
  begin();
  return stop;
}

export function setSound(on: boolean) {
  soundOn = on;
  if (!on) for (const stop of [...playing]) stop();
  listeners.forEach((f) => f());
}

export const isSoundOn = () => soundOn;

export function onSoundChange(f: () => void) {
  listeners.add(f);
  return () => {
    listeners.delete(f);
  };
}
