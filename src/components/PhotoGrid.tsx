"use client";

import { useEffect, useState } from "react";
import Media from "./Media";
import type { Photo } from "@/content/site";

const fileName = (i: number) => `IMG_${String(i + 1).padStart(4, "0")}.JPG`;

export default function PhotoGrid({ photos }: { photos: Photo[] }) {
  const [open, setOpen] = useState<number | null>(null);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") setOpen((o) => (o === null ? o : (o + 1) % photos.length));
      if (e.key === "ArrowLeft") setOpen((o) => (o === null ? o : (o - 1 + photos.length) % photos.length));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, photos.length]);

  const go = (d: number) => setOpen((o) => (o === null ? o : (o + d + photos.length) % photos.length));

  return (
    <>
      <div className="files">
        {photos.map((p, i) => (
          <button key={i} className="file" onClick={() => setOpen(i)} aria-label={`Open ${p.title}`}>
            <span className="file-thumb bevel-in">
              <Media src={p.src} alt={p.title} seed={i} sizes="(max-width: 700px) 50vw, 20vw" />
            </span>
            <span className="file-name">{fileName(i)}</span>
          </button>
        ))}
      </div>

      {open !== null && (
        <div className="dialog-wrap" onClick={() => setOpen(null)} role="dialog" aria-modal="true">
          <div className="win viewer" onClick={(e) => e.stopPropagation()}>
            <div className="titlebar">
              <span className="titlebar-text">
                {fileName(open)} — {photos[open].title}
                {photos[open].place && `, ${photos[open].place}`}
              </span>
              <span className="titlebar-btns">
                <button className="tb-btn" onClick={() => setOpen(null)} aria-label="Close">
                  ✕
                </button>
              </span>
            </div>
            <div className="viewer-frame bevel-in">
              <Media src={photos[open].src} alt={photos[open].title} seed={open} sizes="90vw" />
            </div>
            <div className="dialog-actions">
              <button className="btn" onClick={() => go(-1)}>
                ◀ Prev
              </button>
              <button className="btn" onClick={() => go(1)}>
                Next ▶
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
