import PhotoGrid from "@/components/PhotoGrid";
import { photos } from "@/content/site";

export const metadata = { title: "Photo" };

export default function PhotoPage() {
  return (
    <section className="band">
      <h1 className="page-title">Photo</h1>
      <PhotoGrid photos={photos} />
    </section>
  );
}
