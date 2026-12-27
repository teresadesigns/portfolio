"use client";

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
  const resumeAt = useRef(0);
  const rail = useRef<HTMLDivElement>(null);
  const slider = useRef<HTMLInputElement>(null);
  const stops = useRef<number[]>([]);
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
      const limit = stops.current.at(-1) || 1;
      const x = reduced.matches ? el.scrollLeft : el.scrollLeft % (limit + 1);
      input.value = String(100 * x / limit);
    };
    const measure = () => {
      const { left, width } = run.getBoundingClientRect();
      const limit = reduced.matches ? el.scrollWidth - el.clientWidth : Math.round(width) - 1;
      const positions = Array.from(run.children, child => Math.round(child.getBoundingClientRect().left - left));
      stops.current = [...positions.filter(x => x < limit), limit];
      input.style.setProperty("--handle", `${100 * el.clientWidth / width}%`);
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
      const area = preview ? el.parentElement! : el;
      const hovering = mouse.matches && area.matches(":hover");
      if (last && time >= resumeAt.current && !hovering && !area.matches(":has(:focus-visible, :active)") && !sheet.current?.open) {
        fraction += Math.min(time - last, 50) * (preview ? 0.06 : 0.04);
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
  }, [paused, grid, preview]);

  function pauseForGesture() {
    if (preview) resumeAt.current = performance.now() + 3000;
    else setPaused(true);
  }

  function movePreview(direction: number) {
    const el = rail.current;
    const positions = stops.current;
    const limit = positions.at(-1);
    if (!el || !limit) return;
    pauseForGesture();
    const x = el.scrollLeft % (limit + 1);
    const looping = el.scrollWidth - el.clientWidth > limit;
    const cards = looping ? positions.slice(0, -1) : positions;
    el.scrollLeft = direction > 0
      ? cards.find(p => p > x + 1) ?? 0
      : cards.findLast(p => p < x - 1) ?? cards.at(-1)!;
  }

  const open = (i: number) => {
    setAt(i);
    sheet.current?.showModal();
    sheet.current?.focus();
    sheet.current?.scrollTo(0, 0);
  };

  const step = (d: number) => setAt((i) => (i + d + pieces.length) % pieces.length);
  const close = () => sheet.current?.close();

  return (
    <>
      <div className={preview ? "gallery preview" : "gallery"}>
        {!preview && (
          <div className="gallery-controls">
            {!grid && <button className="ticker-toggle" type="button" onClick={() => setPaused(!paused)}>
              <span aria-hidden="true">{paused ? "▶" : "Ⅱ"}</span> {paused ? "Play" : "Pause"}
            </button>}
            <button type="button" onClick={() => setGrid(!grid)}>{grid ? "Show ticker" : "Show grid"}</button>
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
          <div className="ticker" ref={rail} onPointerDown={(e) => {
            if (e.pointerType !== "mouse") pauseForGesture();
          }} onTouchMove={pauseForGesture} onWheel={(e) => { if (e.deltaX) pauseForGesture(); }}>
            {[false, true].map((copy) => (
              <div key={String(copy)} className="ticker-run" aria-hidden={copy || undefined}>
                {pieces.map((item, i) => {
                  const p = item.thumbnail ?? item;
                  return (
                    <button key={p.src} type="button" tabIndex={copy ? -1 : 0} aria-haspopup="dialog"
                      onMouseDown={(e) => e.preventDefault()} onClick={() => open(i)}>
                      <GalleryImage art={p} decorative />
                      <span>{item.title}</span>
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
              onInput={e => {
                pauseForGesture();
                if (rail.current) rail.current.scrollLeft = e.currentTarget.valueAsNumber / 100 * (stops.current.at(-1) ?? 0);
              }}
              onKeyDown={e => {
                if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
                  e.preventDefault();
                  movePreview(e.key === "ArrowLeft" ? -1 : 1);
                }
              }}
            />
            {[-1, 1].map(direction => (
              <button key={direction} type="button" aria-label={direction < 0 ? "Previous project" : "Next project"}
                onClick={() => movePreview(direction)}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
                  <path d="M3 12h18m-7-7 7 7-7 7" />
                </svg>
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
