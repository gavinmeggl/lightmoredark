"use client";

import { useEffect, useState } from "react";
import Media from "./Media";
import type { Photo } from "@/content/site";

export default function PhotoGrid({ photos }: { photos: Photo[] }) {
  const [open, setOpen] = useState<number | null>(null);
  const go = (d: number) => setOpen((o) => (o === null ? o : (o + d + photos.length) % photos.length));

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  return (
    <>
      <div className="items">
        {photos.map((p, i) => (
          <button key={i} className="item" onClick={() => setOpen(i)} aria-label={`Open ${p.title}`}>
            <span className="item-img photo">
              <Media src={p.src} alt={p.title} seed={i} sizes="(max-width: 700px) 50vw, 33vw" />
            </span>
            <span className="item-title">{p.title}</span>
            {p.place && <span className="item-sub">{p.place}</span>}
          </button>
        ))}
      </div>

      {open !== null && (
        <div className="lightbox" onClick={() => setOpen(null)} role="dialog" aria-modal="true">
          <div className="lightbox-frame" onClick={(e) => e.stopPropagation()}>
            <Media src={photos[open].src} alt={photos[open].title} seed={open} sizes="90vw" />
          </div>
          <div className="lightbox-bar" onClick={(e) => e.stopPropagation()}>
            <button onClick={() => go(-1)}>‹ Prev</button>
            <span>
              {photos[open].title}
              {photos[open].place && ` — ${photos[open].place}`}
            </span>
            <button onClick={() => go(1)}>Next ›</button>
          </div>
          <button className="lightbox-x" onClick={() => setOpen(null)} aria-label="Close">
            ✕
          </button>
        </div>
      )}
    </>
  );
}
