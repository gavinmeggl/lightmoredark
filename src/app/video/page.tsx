import VideoCard from "@/components/VideoCard";
import Window from "@/components/Window";
import { FilmIcon } from "@/components/Icons";
import { videos } from "@/content/site";

export const metadata = { title: "Video" };

export default function VideoPage() {
  return (
    <Window
      title="Videos"
      icon={<FilmIcon size={16} />}
      address="C:\LMD\Video"
      closeHref="/"
      status={<span>{videos.length} object(s)</span>}
      className="page-win"
    >
      <div className="grid videos">
        {videos.map((v, i) => (
          <VideoCard key={i} v={v} seed={i} />
        ))}
      </div>
    </Window>
  );
}
