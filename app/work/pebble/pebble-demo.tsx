"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type PointerEvent } from "react";
import { Pebble, type Status, type Tab } from "./engine";
import { Hand } from "./hand";
import { drawTracks, lanes } from "./tracks";
import { isSoundOn, loadSounds, onSoundChange, setSound, unlockSound } from "./sound";

// The outline of the Pebble in the photo, wider at one end.
const egg = (() => {
  const points = Array.from({ length: 97 }, (_, i) => {
    const t = (i / 96) * Math.PI * 2 - Math.PI / 2;
    const c = Math.cos(t);
    return `${(213 * c).toFixed(1)} ${(152 * Math.sin(t) * (1 + 0.13 * c) * (1 - 0.04 * c * c)).toFixed(1)}`;
  });
  return `M${points.join("L")}Z`;
})();

const say = ({ tab, call, mode, pressed, ready, exam }: Status): [string, string] => {
  if (tab === "soothe") {
    if (ready) return ["Now let go.", mode ? "Soothing turns off." : "Soothing turns on, and it starts with warmth."];
    if (!mode) return pressed ? ["Keep holding.", "Let go after 2\u00a0seconds."] : ["Hold Pebble for 2\u00a0seconds.", "It turns on soothing, and it starts with warmth."];
    return [["", "Warmth is on.", "Cooling is on.", "The breathing light is on."][mode], "Two quick squeezes change it. Hold for 2\u00a0seconds to turn it off."];
  }
  if (exam && !pressed && (call === "idle" || call === "coming")) return ["Hold Pebble for 5\u00a0seconds.", "You are in an exam now, so the call will wait."];
  if (call === "waiting") return ["Not yet.", "You are in an exam, so the call waits. Turn off the exam to let it through."];
  if (call === "coming") return ["Your companion is coming.", "Pebble gives three pulses, and each one is stronger."];
  if (call === "sent") return [exam ? "Pebble got it." : "The call is sent.", exam ? "Two quick green blinks say so." : "Two quick green blinks say that Pebble got it."];
  if (pressed) return ["Keep holding.", "The buzzes get stronger until the call is sent."];
  if (call === "early") return ["You let go early, so nobody was called.", "Hold it for 5\u00a0seconds to call."];
  return ["Hold Pebble for 5\u00a0seconds.", "It calls the person who came with you."];
};

/** The live Pebble. Its three parts sit in the colored panel at the top of the page, around the title. */
export function PebbleDemo() {
  const [pebble] = useState(() => new Pebble());
  const [hand] = useState(() => new Hand());
  const [status, setStatus] = useState<Status>(() => pebble.status());
  const [used, setUsed] = useState(false);
  const sound = useSyncExternalStore(onSoundChange, isSoundOn, () => true);
  const stage = useRef<HTMLDivElement>(null);
  const tracks = useRef<HTMLCanvasElement>(null);
  const palm = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = stage.current;
    const canvas = tracks.current;
    const closing = palm.current;
    if (!el || !canvas || !closing) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;

    const part = (name: string) => el.querySelectorAll<SVGElement | HTMLElement>(name);
    const show = (parts: ReturnType<typeof part>, v: number) => parts.forEach((x) => { x.style.opacity = v.toFixed(3); });
    const [warm, cool, slit, r1, r2, r3, hold] = [".demo-warm", ".demo-cool", ".slit", ".r1", ".r2", ".r3", ".hold-now"].map(part);

    const draw = (time: number) => {
      const now = pebble.tick();
      hand.step(time);
      hand.draw(closing, now.light, now.tint);
      show(warm, now.warm);
      show(cool, now.cool);
      // The fingers cover the light, so it shines out between them.
      show(slit, now.light * (1 - hand.closed));
      // Each ring shows the vibration a moment later than the one inside it.
      show(r1, now.vibration * 1.1);
      show(r2, pebble.strength(now.t - 70) * 0.8);
      show(r3, pebble.strength(now.t - 140) * 0.5);
      const held = pebble.held();
      hold[0].style.strokeDasharray = `${held.toFixed(3)} 2`;
      show(hold, held ? 1 : 0);
      el.dataset.tint = now.tint;
      drawTracks(canvas, pebble);
      if (pebble.busy() || hand.moving) {
        frame = requestAnimationFrame(draw);
      } else {
        frame = 0;
        pebble.pause();
      }
    };
    const wake = () => {
      if (frame) return;
      pebble.start();
      frame = requestAnimationFrame(draw);
    };
    const sleep = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      pebble.halt();
    };

    pebble.connect(() => {
      const next = pebble.status();
      hand.to(next.pressed, still.matches);
      setStatus(next);
    }, wake);

    const seen = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) sleep();
      else {
        loadSounds();
        hand.load(closing.clientWidth * Math.min(2, window.devicePixelRatio));
        if (pebble.busy()) wake();
      }
    }, { rootMargin: "200px" });
    seen.observe(el);
    const resized = new ResizeObserver(() => drawTracks(canvas, pebble));
    resized.observe(canvas);
    const hidden = () => (document.hidden ? sleep() : pebble.busy() && wake());
    document.addEventListener("visibilitychange", hidden);
    return () => {
      sleep();
      seen.disconnect();
      resized.disconnect();
      document.removeEventListener("visibilitychange", hidden);
    };
  }, [pebble, hand]);

  const press = () => {
    unlockSound();
    setUsed(true);
    pebble.press();
  };
  const pick = (tab: Tab) => {
    setUsed(false);
    pebble.reset(tab);
  };
  const [title, text] = say(status);
  const { tab } = status;

  return (
    <>
      <div className="demo-stage" id="try" ref={stage} data-pressed={status.pressed || undefined}>
        <div className="demo-hand">
          <img src="/work/pebble/hand.webp" fetchPriority="high" width={1280} height={960} alt="Pebble strapped to the palm of an open hand" draggable={false} />
          <canvas ref={palm} aria-hidden="true" />
          <i className="demo-warm" />
          <i className="demo-cool" />
          <i className="demo-dim" />
          <svg viewBox="0 0 1280 960" aria-hidden="true">
            <g transform="translate(684 586) rotate(55)">
              <path className="ring r1" d={egg} />
              <path className="ring r2" d={egg} />
              <path className="ring r3" d={egg} />
              <path className="hold-path" d={egg} />
              <path className="hold-path hold-now" d={egg} pathLength={1} />
            </g>
            <path className="slit slit-glow" d="M725 630L759 679" />
            <path className="slit" d="M725 630L759 679" />
          </svg>
          <button
            type="button"
            className="demo-pebble"
            aria-label={tab === "call" ? "Pebble. Hold for 5 seconds to call." : "Pebble. Hold for 2 seconds to turn soothing on or off. Squeeze twice to change the mode."}
            onPointerDown={(e: PointerEvent<HTMLButtonElement>) => {
              if (e.button) return;
              e.currentTarget.setPointerCapture(e.pointerId);
              press();
            }}
            onPointerUp={() => pebble.release()}
            onPointerCancel={() => pebble.cancel()}
            onLostPointerCapture={() => pebble.release()}
            onKeyDown={(e) => {
              if (e.key !== " " && e.key !== "Enter") return;
              e.preventDefault();
              if (!e.repeat) press();
            }}
            onKeyUp={(e) => (e.key === " " || e.key === "Enter") && pebble.release()}
            onBlur={() => pebble.release()}
            onContextMenu={(e) => e.preventDefault()}
          />
        </div>
        {!used && <p className="demo-hint" aria-hidden="true">Press and hold</p>}
      </div>

      <div className="demo-side">
        <div className="demo-tabs" role="group" aria-label="What to try">
          <button type="button" aria-pressed={tab === "call"} onClick={() => pick("call")}>Calling</button>
          <button type="button" aria-pressed={tab === "soothe"} onClick={() => pick("soothe")}>Soothing</button>
        </div>
        <div className="demo-say" aria-live="polite">
          <p>{title}</p>
          <p>{text}</p>
        </div>
        <div className="demo-set">
          <label>
            <input type="checkbox" role="switch" checked={sound} onChange={(e) => { setSound(e.target.checked); if (e.target.checked) unlockSound(); }} />
            Hear the vibrations
          </label>
          {tab === "call" && (
            <label>
              <input type="checkbox" role="switch" checked={status.exam} onChange={(e) => { unlockSound(); pebble.setExam(e.target.checked); }} />
              You are in an exam
            </label>
          )}
        </div>
      </div>

      <div className="demo-tracks" data-used={used || undefined}>
        <ul>
          {lanes[tab].map((l) => (
            <li key={l.key} style={{ height: l.size }}>
              <b>{l.name}</b>
              <span>{l.hint}</span>
            </li>
          ))}
        </ul>
        <canvas ref={tracks} aria-hidden="true" />
      </div>
    </>
  );
}
