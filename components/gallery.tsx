"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";

export type GalleryPiece = {
  src: string;
  alt: string;
  title: string;
  caption: string;
  details?: string[];
  link?: { href: string; label: string };
  /** Path of the full case study, if there is one. */
  caseStudy?: string;
};

export function Gallery({ pieces }: { pieces: GalleryPiece[] }) {
  const [open, setOpen] = useState<number | null>(null);
  const close = useCallback(() => setOpen(null), []);
  const step = useCallback(
    (d: number) => setOpen((i) => (i === null ? i : (i + d + pieces.length) % pieces.length)),
    [pieces.length],
  );

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open, close, step]);

  const piece = open === null ? null : pieces[open];
  const navBtn: React.CSSProperties = {
    background: "rgba(255,255,255,0.12)",
    color: "#fff",
    border: "none",
    borderRadius: "999px",
    width: 44,
    height: 44,
    fontSize: 20,
    cursor: "pointer",
  };

  return (
    <>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 300px), 1fr))",
          gap: "48px 24px",
        }}
      >
        {pieces.map((p, i) => (
          <figure key={p.src} style={{ margin: 0 }}>
            <button
              type="button"
              onClick={() => setOpen(i)}
              aria-label={`View ${p.title} larger`}
              className="gallery-thumb"
              style={{ display: "block", width: "100%", padding: 0, border: "none", background: "none", cursor: "zoom-in" }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={p.src}
                alt={p.alt}
                loading="lazy"
                style={{
                  width: "100%",
                  aspectRatio: "4 / 3",
                  objectFit: "cover",
                  objectPosition: "top",
                  display: "block",
                  borderRadius: "8px",
                  background: "var(--surface)",
                }}
              />
            </button>
            <figcaption style={{ marginTop: "14px" }}>
              <p style={{ fontSize: "18px", fontWeight: 400, letterSpacing: "-0.01em", color: "var(--foreground)" }}>{p.title}</p>
              <p style={{ marginTop: "4px", fontSize: "14px", color: "var(--foreground-muted)", lineHeight: 1.6 }}>{p.caption}</p>
              {p.caseStudy && (
                <Link
                  href={p.caseStudy}
                  style={{ display: "inline-block", marginTop: "8px", marginRight: "16px", fontSize: "14px", color: "var(--accent)", borderBottom: "1px solid var(--accent)" }}
                >
                  Read case study →
                </Link>
              )}
              {p.link && (
                <a
                  href={p.link.href}
                  target="_blank"
                  rel="noopener"
                  style={{ display: "inline-block", marginTop: "8px", fontSize: "14px", color: "var(--accent)", borderBottom: "1px solid var(--accent)" }}
                >
                  {p.link.label} ↗
                </a>
              )}
            </figcaption>
          </figure>
        ))}
      </div>

      {piece && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={piece.title}
          onClick={close}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 100,
            background: "rgba(20,20,20,0.92)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "flex-start",
            overflowY: "auto",
            padding: "72px 24px 40px",
            gap: "20px",
          }}
        >
          <button
            type="button"
            onClick={close}
            aria-label="Close"
            autoFocus
            style={{ ...navBtn, position: "fixed", top: 16, right: 16 }}
          >
            ×
          </button>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={piece.src}
            alt={piece.alt}
            onClick={(e) => e.stopPropagation()}
            style={{ maxWidth: "min(1200px, 100%)", maxHeight: "62vh", objectFit: "contain", borderRadius: "8px" }}
          />
          <div onClick={(e) => e.stopPropagation()} style={{ color: "#eee", maxWidth: "70ch", textAlign: "left" }}>
            <p style={{ fontWeight: 600, color: "#fff", fontSize: "1.25rem" }}>{piece.title}</p>
            <p style={{ marginTop: "0.25rem", color: "#c8c8c8", lineHeight: 1.6 }}>{piece.caption}</p>
            {piece.details?.map((d) => (
              <p key={d} style={{ marginTop: "0.75rem", color: "#e4e4e4", lineHeight: 1.7 }}>
                {d}
              </p>
            ))}
            {piece.caseStudy && (
              <Link
                href={piece.caseStudy}
                style={{ display: "inline-block", marginTop: "1rem", marginRight: "1.25rem", color: "#8FA4FF", borderBottom: "1px solid #8FA4FF" }}
              >
                Read case study →
              </Link>
            )}
            {piece.link && (
              <a
                href={piece.link.href}
                target="_blank"
                rel="noopener"
                style={{ display: "inline-block", marginTop: "1rem", color: "#8FA4FF", borderBottom: "1px solid #8FA4FF" }}
              >
                {piece.link.label} ↗
              </a>
            )}
          </div>
          <div onClick={(e) => e.stopPropagation()} style={{ display: "flex", gap: "12px" }}>
            <button type="button" onClick={() => step(-1)} aria-label="Previous" style={navBtn}>
              ←
            </button>
            <button type="button" onClick={() => step(1)} aria-label="Next" style={navBtn}>
              →
            </button>
          </div>
        </div>
      )}
    </>
  );
}
