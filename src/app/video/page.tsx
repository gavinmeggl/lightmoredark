import VideoCard from "@/components/VideoCard";
import { videos } from "@/content/site";

export const metadata = { title: "Video" };

export default function VideoPage() {
  return (
    <section className="band">
      <h1 className="page-title">Video</h1>
      <div className="items">
        {videos.map((v, i) => (
          <VideoCard key={i} v={v} seed={i} />
        ))}
      </div>
    </section>
  );
}
