import type { Video } from "@/content/site";
import Placeholder from "./Placeholder";

export default function VideoCard({ v, seed = 0 }: { v: Video; seed?: number }) {
  const src = v.youtubeId
    ? `https://www.youtube-nocookie.com/embed/${v.youtubeId}`
    : v.vimeoId
      ? `https://player.vimeo.com/video/${v.vimeoId}`
      : null;

  return (
    <article className="item">
      <div className="item-img wide">
        {src ? (
          <iframe
            src={src}
            title={v.title}
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <Placeholder label="Video coming soon" seed={seed} />
        )}
      </div>
      <h3 className="item-title">{v.title}</h3>
      <p className="item-sub">
        {v.category}
        {v.year && ` — ${v.year}`}
      </p>
    </article>
  );
}
