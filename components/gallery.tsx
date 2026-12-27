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
    sheet.current?.scrollTo(0, 0);
  }, [at]);

  const step = (d: number) => setAt((i) => (i + d + pieces.length) % pieces.length);
  const close = () => sheet.current?.close();

  return (
    <>
      <div className="plays">
        {pieces.map((p, i) => (
          <figure key={p.src} className="play" style={{ "--ratio": p.size[0] / p.size[1] } as CSSProperties}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={p.src} width={p.size[0]} height={p.size[1]} alt={p.alt} loading={i < 2 ? "eager" : "lazy"} />
            <figcaption>
              <h2>
                <button type="button" aria-haspopup="dialog" onClick={() => { setAt(i); sheet.current?.showModal(); }}>{p.title}</button>
              </h2>
              <p>{p.caption}</p>
            </figcaption>
          </figure>
        ))}
      </div>

      <dialog
        ref={sheet}
        className="sheet"
        aria-label={piece.title}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
      >
        <div className="sheet-wrap">
          <div className="sheet-bar">
            <p>{at + 1} of {pieces.length}</p>
            <div>
              <button type="button" onClick={() => step(-1)}>Previous</button>
              <button type="button" onClick={() => step(1)}>Next</button>
              <button type="button" onClick={close} autoFocus>Close</button>
            </div>
          </div>
          <div className="sheet-in">
            {/* eslint-disable-next-line @next/next/no-img-element */}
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
