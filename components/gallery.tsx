"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";

export type GalleryPiece = {
  src: string;
  /** Width and height of the picture, so the page does not move while it loads. */
  size: [number, number];
  alt: string;
  title: string;
  caption: string;
  details?: string[];
  link?: { href: string; label: string };
  /** Path of the full case study, if there is one. */
  caseStudy?: string;
};

export function Gallery({ pieces }: { pieces: GalleryPiece[] }) {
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
  const close = () => sheet.current?.close();

  return (
    <>
      <div className="plays">
        {pieces.map((p, i) => (
          <figure key={p.src} className="play" style={{ "--ratio": p.size[0] / p.size[1] } as CSSProperties}>
            <img src={p.src} width={p.size[0]} height={p.size[1]} alt={p.alt} loading={i < 2 ? "eager" : "lazy"} />
            <figcaption>
              <h2>
                <button type="button" aria-haspopup="dialog" onClick={() => open(i)}>{p.title}</button>
              </h2>
              <p>{p.caption}</p>
            </figcaption>
          </figure>
        ))}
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
            <img key={piece.src} src={piece.src} width={piece.size[0]} height={piece.size[1]} alt={piece.alt} loading="lazy" />
            <div>
              <h2>{piece.title}</h2>
              <p>{piece.caption}</p>
              {piece.details?.map((d) => <p key={d}>{d}</p>)}
              {piece.caseStudy && <p><Link href={piece.caseStudy}>Read the case study</Link></p>}
              {piece.link && <p><a href={piece.link.href} target="_blank" rel="noopener">{piece.link.label}</a></p>}
            </div>
          </div>
        </div>
      </dialog>
    </>
  );
}
