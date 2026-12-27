"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { playSound, unlockSound } from "./sound";

/** One vibration as a graph. Click it to hear it. */
export function Pattern({ name, sound, seconds, path }: { name: string; sound: string; seconds: number; path: string }) {
  const [progress, setProgress] = useState<number | null>(null);
  const frame = useRef(0);
  const quiet = useRef(() => {});
  useEffect(() => () => { cancelAnimationFrame(frame.current); quiet.current(); }, []);

  const stop = () => {
    cancelAnimationFrame(frame.current);
    quiet.current();
    setProgress(null);
  };
  const play = () => {
    unlockSound();
    quiet.current = playSound(sound);
    const from = performance.now();
    const tick = () => {
      const p = (performance.now() - from) / (seconds * 1000);
      if (p >= 1) return setProgress(null);
      setProgress(p);
      frame.current = requestAnimationFrame(tick);
    };
    tick();
  };

  const on = progress !== null;
  return (
    <button type="button" className="pattern" onClick={on ? stop : play} aria-label={`${on ? "Stop" : "Play"} the vibration for ${name}, ${seconds} seconds`}>
      <svg viewBox="0 0 320 73" preserveAspectRatio="none" aria-hidden="true">
        <path d={path} className={on ? "off" : undefined} />
        {on && <path d={path} className="progress" style={{ "--remaining": `${(1 - progress) * 100}%` } as CSSProperties} />}
      </svg>
      <span aria-hidden="true">
        <svg viewBox="0 0 14 14" width="14" height="14">{on ? <path d="M2 2h10v10H2z" /> : <path d="M3 1l10 6-10 6z" />}</svg>
        {on ? "Stop" : "Play"}
      </span>
    </button>
  );
}
