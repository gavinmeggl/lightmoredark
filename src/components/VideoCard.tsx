import type { Video } from "@/content/site";
import Placeholder from "./Placeholder";

// Styled like an old desktop media player.
export default function VideoCard({ v, seed = 0 }: { v: Video; seed?: number }) {
  const src = v.youtubeId
    ? `https://www.youtube-nocookie.com/embed/${v.youtubeId}`
    : v.vimeoId
      ? `https://player.vimeo.com/video/${v.vimeoId}`
      : null;

  return (
    <article className="win player">
      <div className="titlebar small">
        <span className="titlebar-text">▶ {v.title}</span>
      </div>
      <div className="player-screen">
        {src ? (
          <iframe
            src={src}
            title={v.title}
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <Placeholder label="No signal" seed={seed} />
        )}
      </div>
      <div className="player-controls">
        <span className="btn mini" aria-hidden="true">▶</span>
        <span className="btn mini" aria-hidden="true">■</span>
        <span className="seek bevel-in" aria-hidden="true"><span /></span>
        <span className="player-meta">
          {v.category.toUpperCase()}
          {v.year && ` · ${v.year}`}
        </span>
      </div>
    </article>
  );
}
