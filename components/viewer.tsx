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
  /** The steps, details and photos under the story. */
  more?: (Artwork & { says?: string })[];
};

export function ratioOf({ size, crop }: Artwork) {
  return crop ? crop[2] / crop[3] : size[0] / size[1];
}

export function GalleryImage({ art, decorative }: { art: Artwork; decorative?: boolean }) {
  const [width, height] = art.size;
  const [x, y, w, h] = art.crop ?? [0, 0, width, height];
  return (
    <span className="art-frame" style={{ "--ratio": ratioOf(art) } as CSSProperties}>
      <img src={art.src} width={width} height={height} alt={decorative ? "" : art.alt} loading="lazy"
        style={{ width: `${100 * width / w}%`, left: `${-100 * x / w}%`, top: `${-100 * y / h}%`, filter: art.filter }} />
    </span>
  );
}

/** One Playground piece over the whole screen, with its story. The homepage and the Playground page share it. */
export function useViewer(pieces: GalleryPiece[]) {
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

  const open = (i: number) => {
    setAt(i);
    sheet.current?.showModal();
    sheet.current?.focus();
    sheet.current?.scrollTo(0, 0);
  };

  const step = (d: number) => setAt((i) => (i + d + pieces.length) % pieces.length);

  const viewer = (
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
            <button type="button" onClick={() => sheet.current?.close()}>Close</button>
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
        {piece.more && (
          <div className="sheet-more">
            {piece.more.map((art) => (
              <figure key={art.src} style={{ "--ratio": ratioOf(art) } as CSSProperties}>
                <GalleryImage art={art} />
                {art.says && <figcaption>{art.says}</figcaption>}
              </figure>
            ))}
          </div>
        )}
      </div>
    </dialog>
  );

  return { open, viewer };
}
