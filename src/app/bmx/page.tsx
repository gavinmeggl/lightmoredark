import Media from "@/components/Media";
import VideoCard from "@/components/VideoCard";
import { riders, videos } from "@/content/site";

export const metadata = { title: "BMX" };

export default function BmxPage() {
  const clips = videos.filter((v) => v.category === "bmx");
  return (
    <>
      <section className="band">
        <h1 className="page-title">BMX</h1>
        <div className="items four">
          {riders.map((r, i) => (
            <article key={r.name} className="item">
              <div className="item-img">
                <Media src={r.src} alt={r.name} seed={i + 3} sizes="(max-width: 700px) 50vw, 25vw" />
              </div>
              <h3 className="item-title">{r.name}</h3>
              <p className="item-sub">{r.role}</p>
              {r.instagram && (
                <a className="item-sub" href={`https://instagram.com/${r.instagram}`} target="_blank" rel="noreferrer">
                  @{r.instagram}
                </a>
              )}
            </article>
          ))}
        </div>
      </section>
      <section className="band rule">
        <div className="band-head">
          <h2>Clips</h2>
        </div>
        <div className="items">
          {clips.map((v, i) => (
            <VideoCard key={i} v={v} seed={i + 1} />
          ))}
        </div>
      </section>
    </>
  );
}
