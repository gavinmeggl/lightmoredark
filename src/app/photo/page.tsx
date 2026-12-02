import PhotoGrid from "@/components/PhotoGrid";
import Window from "@/components/Window";
import { CameraIcon } from "@/components/Icons";
import { photos } from "@/content/site";

export const metadata = { title: "Photo" };

export default function PhotoPage() {
  return (
    <Window
      title="My Photos"
      icon={<CameraIcon size={16} />}
      address="C:\LMD\Photo"
      closeHref="/"
      status={<span>{photos.length} object(s) — double-click to open</span>}
      className="page-win"
    >
      <PhotoGrid photos={photos} />
    </Window>
  );
}
