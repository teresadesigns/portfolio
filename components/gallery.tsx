"use client";

import { Arrow } from "@/components/arrow";
import { useEffect, useRef, useState, type CSSProperties } from "react";

type Artwork = {
  src: string;
  /** Width and height of the picture, so the page does not move while it loads. */
  size: [number, number];
  alt: string;
  /** Visible rectangle in source pixels. The original render stays intact. */
  crop?: [left: number, top: number, width: number, height: number];
  filter?: string;
};

export type GalleryPiece = Artwork & {
  thumbnail?: Artwork;
  title: string;
  caption: string;
  details?: string[];
  link?: { href: string; label: string };
};

function ratioOf({ size, crop }: Artwork) {
  return crop ? crop[2] / crop[3] : size[0] / size[1];
}

function GalleryImage({ art, decorative }: { art: Artwork; decorative?: boolean }) {
  const [width, height] = art.size;
  const [x, y, w, h] = art.crop ?? [0, 0, width, height];
  return (
    <span className="art-frame" style={{ "--ratio": ratioOf(art) } as CSSProperties}>
      <img src={art.src} width={width} height={height} alt={decorative ? "" : art.alt} loading="lazy"
        style={{ width: `${100 * width / w}%`, left: `${-100 * x / w}%`, top: `${-100 * y / h}%`, filter: art.filter }} />
    </span>
  );
}

export function Gallery({ pieces, preview = false }: { pieces: GalleryPiece[]; preview?: boolean }) {
  const [grid, setGrid] = useState(false);
  const [paused, setPaused] = useState(false);
  /** Where a finger came down on the strip. It stands still until the finger is up. */
  const held = useRef<[number, number] | null>(null);
  const rail = useRef<HTMLDivElement>(null);
  const slider = useRef<HTMLInputElement>(null);
  const stops = useRef<number[]>([]);
  /** The width of one copy, or 0 when the strip does not repeat. */
  const loop = useRef(0);
  /** Where the arrows are going, so quick clicks add up. */
  const goal = useRef({ x: 0, until: 0 });
  const [at, setAt] = useState(0);
  const sheet = useRef<HTMLDialogElement>(null);
  const piece = pieces[at];

  useEffect(() => {
    const el = sheet.current;
    if (!el?.open) return;
    el.scrollTo(0, 0);
    // The link that had the focus may be gone in the next piece, and then the arrow keys would stop.
    if (!el.contains(document.activeElement)) el.focus();
  }, [at]);

  // Follow native swipes and automatic scrolling without rendering on every frame.
  useEffect(() => {
    const el = rail.current;
    const input = slider.current;
    const run = el?.firstElementChild;
    if (!el || !input || !run) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      const x = loop.current ? el.scrollLeft % loop.current : el.scrollLeft;
      input.value = String(Math.min(100, 100 * x / (stops.current.at(-1) || 1)));
      // A screen reader says the project, and not a number like 11.14.
      const card = stops.current.findLastIndex((p) => p <= x + 1);
      input.setAttribute("aria-valuetext", pieces[Math.min(Math.max(card, 0), pieces.length - 1)].title);
    };
    const measure = () => {
      const { left, width } = run.getBoundingClientRect();
      const end = el.scrollWidth - el.clientWidth;
      const positions = Array.from(run.children, child => Math.round(child.getBoundingClientRect().left - left));
      loop.current = reduced.matches ? 0 : Math.round(width);
      stops.current = loop.current ? positions : [...positions.filter(x => x < end), end];
      sync();
    };
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    observer.observe(run);
    reduced.addEventListener("change", measure);
    el.addEventListener("scroll", sync);
    measure();
    return () => {
      observer.disconnect();
      reduced.removeEventListener("change", measure);
      el.removeEventListener("scroll", sync);
    };
  }, [preview, pieces]);

  // Native horizontal scrolling keeps the strip usable by touch, trackpad and keyboard.
  useEffect(() => {
    const el = rail.current;
    if (!el || grid || paused) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mouse = window.matchMedia("(hover: hover) and (pointer: fine)");
    let frame = 0;
    let last = 0;
    let fraction = 0;

    function advance(time: number) {
      if (!el) return;
      const hovering = mouse.matches && el.matches(":hover");
      if (last && !held.current && !hovering && !el.matches(":has(:focus-visible, :active)") && !sheet.current?.open) {
        // One pixel a frame. A speed in between, like 40, leaves every third frame standing still.
        fraction += Math.min(time - last, 50) * 0.06;
        const pixels = Math.floor(fraction);
        fraction -= pixels;
        // The second copy takes over at exactly the width of the first.
        if (pixels) el.scrollLeft = (el.scrollLeft + pixels) % (el.scrollWidth / 2);
      }
      last = time;
      frame = requestAnimationFrame(advance);
    }

    let visible = false;
    const sync = () => {
      cancelAnimationFrame(frame);
      last = 0;
      if (visible && !reduced.matches) frame = requestAnimationFrame(advance);
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(el);
    reduced.addEventListener("change", sync);
    return () => {
      observer.disconnect();
      reduced.removeEventListener("change", sync);
      cancelAnimationFrame(frame);
    };
  }, [paused, grid]);

  function movePreview(direction: number) {
    const el = rail.current;
    const cards = stops.current;
    const run = loop.current;
    if (!el || !cards.length) return;
    // Someone who moves the row wants to look, so it stops moving by itself.
    setPaused(true);
    const now = performance.now();
    let x = now < goal.current.until ? goal.current.x : el.scrollLeft;
    // At the seam the strip first changes to the other copy, which shows the same pictures.
    let seam = 0;
    if (run && direction > 0 && x >= run - 1) seam = -run;
    if (run && direction < 0) seam = x <= 1 ? run : x > run + 1 ? -run : 0;
    if (seam) {
      x += seam;
      el.scrollLeft += seam;
    }
    const to = direction > 0 ? cards.find(p => p > x + 1) ?? run : cards.findLast(p => p < x - 1) ?? cards.at(-1)!;
    goal.current = { x: to, until: now + 600 };
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({ left: to, behavior: still ? "instant" : "smooth" });
  }

  const open = (i: number) => {
    setAt(i);
    sheet.current?.showModal();
    sheet.current?.focus();
    sheet.current?.scrollTo(0, 0);
  };

  const step = (d: number) => setAt((i) => (i + d + pieces.length) % pieces.length);
  const close = () => sheet.current?.close();

  const toggle = (
    <button className="ticker-toggle" type="button" onClick={() => setPaused(!paused)}>
      <svg viewBox="0 0 14 14" width="14" height="14" fill="currentColor" aria-hidden="true">
        <path d={paused ? "M2 1v12l11-6z" : "M2 1h3.5v12H2zM8.5 1H12v12H8.5z"} />
      </svg>
      {paused ? "Play" : "Pause"}
    </button>
  );

  return (
    <>
      <div className={preview ? "gallery preview" : "gallery"}>
        {!preview && (
          <div className="gallery-controls">
            {!grid && toggle}
            <button type="button" onClick={() => setGrid(!grid)}>{grid ? "Show moving row" : "Show grid"}</button>
          </div>
        )}
        {grid ? (
          <div className="plays">
            {pieces.map((item, i) => {
              const p = item.thumbnail ?? item;
              return (
                <figure key={p.src} className="play" style={{ "--ratio": ratioOf(p) } as CSSProperties}>
                  <GalleryImage art={p} />
                  <figcaption>
                    <h2><button type="button" aria-haspopup="dialog" onClick={() => open(i)}>{item.title}</button></h2>
                    <p>{item.caption}</p>
                  </figcaption>
                </figure>
              );
            })}
          </div>
        ) : (
          <div className="ticker" ref={rail}
            onTouchStart={(e) => { held.current = [e.touches[0].clientX, e.touches[0].clientY]; }}
            onTouchMove={(e) => {
              if (!held.current) return;
              const across = Math.abs(e.touches[0].clientX - held.current[0]);
              if (across > 8 && across > Math.abs(e.touches[0].clientY - held.current[1])) setPaused(true);
            }}
            onTouchEnd={() => { held.current = null; }}
            onTouchCancel={() => { held.current = null; }}
            onWheel={(e) => { if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) setPaused(true); }}>
            {[false, true].map((copy) => (
              <div key={String(copy)} className="ticker-run" aria-hidden={copy || undefined}>
                {pieces.map((item, i) => {
                  const p = item.thumbnail ?? item;
                  return (
                    <button key={p.src} type="button" tabIndex={copy ? -1 : 0} aria-haspopup="dialog"
                      onMouseDown={(e) => e.preventDefault()}
                      onFocus={(e) => { if (e.currentTarget.matches(":focus-visible")) e.currentTarget.scrollIntoView({ block: "nearest", inline: "nearest" }); }}
                      onClick={(e) => {
                        // The viewer gives the focus back to this picture when it closes.
                        e.currentTarget.focus({ preventScroll: true });
                        open(i);
                      }}>
                      <GalleryImage art={p} decorative={copy} />
                      <span><span className="ticker-name">{item.title}</span></span>
                    </button>
                  );
                })}
              </div>
            ))}
          </div>
        )}
        {preview && (
          <div className="ticker-nav">
            <input ref={slider} type="range" aria-label="Scroll Playground projects"
              min="0" max="100" step="0.01" defaultValue="0"
              onPointerDown={() => setPaused(true)}
              onInput={e => {
                setPaused(true);
                if (rail.current) rail.current.scrollLeft = e.currentTarget.valueAsNumber / 100 * (stops.current.at(-1) ?? 0);
              }}
              onKeyDown={e => {
                const back = e.key === "ArrowLeft" || e.key === "ArrowDown";
                if (!back && e.key !== "ArrowRight" && e.key !== "ArrowUp") return;
                e.preventDefault();
                movePreview(back ? -1 : 1);
              }}
            />
            {[-1, 1].map(direction => (
              <button key={direction} type="button" aria-label={direction < 0 ? "Previous project" : "Next project"}
                onClick={() => movePreview(direction)}>
                <Arrow />
              </button>
            ))}
          </div>
        )}
      </div>

      <dialog
        ref={sheet}
        className="sheet"
        tabIndex={-1}
        aria-label={piece.title}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
      >
        <div className="wrap">
          <div className="sheet-bar">
            <p aria-live="polite">{at + 1} of {pieces.length}<span className="sr-only">, {piece.title}</span></p>
            <div>
              <button type="button" onClick={() => step(-1)}>Previous</button>
              <button type="button" onClick={() => step(1)}>Next</button>
              <button type="button" onClick={close}>Close</button>
            </div>
          </div>
          <div className="sheet-in">
            <GalleryImage key={piece.src} art={piece} />
            <div>
              <h2>{piece.title}</h2>
              <p>{piece.caption}</p>
              {piece.details?.map((d) => <p key={d}>{d}</p>)}
              {piece.link && <p><a href={piece.link.href} target="_blank" rel="noopener">{piece.link.label}</a></p>}
            </div>
          </div>
        </div>
      </dialog>
    </>
  );
}
