import Media from "@/components/Media";
import VideoCard from "@/components/VideoCard";
import Window from "@/components/Window";
import { BikeIcon } from "@/components/Icons";
import { riders, videos } from "@/content/site";

export const metadata = { title: "BMX" };

export default function BmxPage() {
  const clips = videos.filter((v) => v.category === "bmx");
  return (
    <div className="stack">
      <Window
        title="BMX — The Crew"
        icon={<BikeIcon size={16} />}
        address="C:\LMD\BMX\Crew"
        closeHref="/"
        status={<span>{riders.length} rider(s)</span>}
        className="page-win"
      >
        <div className="grid riders">
          {riders.map((r, i) => (
            <article key={r.name} className="rider">
              <div className="rider-img bevel-in">
                <Media src={r.src} alt={r.name} seed={i + 3} sizes="(max-width: 700px) 50vw, 25vw" />
              </div>
              <h3>{r.name}</h3>
              <p>{r.role}</p>
              {r.instagram && (
                <a href={`https://instagram.com/${r.instagram}`} target="_blank" rel="noreferrer">
                  @{r.instagram}
                </a>
              )}
            </article>
          ))}
        </div>
      </Window>
      <Window
        title="BMX — Clips"
        icon={<BikeIcon size={16} />}
        address="C:\LMD\BMX\Clips"
        status={<span>{clips.length} clip(s)</span>}
        className="page-win"
      >
        <div className="grid videos">
          {clips.map((v, i) => (
            <VideoCard key={i} v={v} seed={i + 1} />
          ))}
        </div>
      </Window>
    </div>
  );
}
