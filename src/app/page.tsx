import Link from "next/link";
import { Emblem, Wordmark } from "@/components/Logo";
import PhotoGrid from "@/components/PhotoGrid";
import ProductCard from "@/components/ProductCard";
import VideoCard from "@/components/VideoCard";
import { photos, products, shopOpen, site, videos } from "@/content/site";

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-emblem">
          <Emblem size={520} priority />
        </div>
        <Wordmark variant="rgb" width={1100} priority className="hero-wordmark" />
        <h1 className="hero-title">{site.tagline}</h1>
        <a href="#shop" className="chevron" aria-label="Scroll down">
          <svg width="28" height="16" viewBox="0 0 28 16" aria-hidden="true">
            <path d="M2 2l12 12L26 2" fill="none" stroke="currentColor" strokeWidth="2.5" />
          </svg>
        </a>
      </section>

      <section id="shop" className="band speckle">
        <div className="band-head">
          <h2>{shopOpen ? "Shop" : "First Drop — Coming Soon"}</h2>
          <Link href="/shop">{shopOpen ? "View all ›" : "Preview ›"}</Link>
        </div>
        <div className="cards">
          {products.slice(0, 4).map((p, i) => (
            <ProductCard key={p.slug} p={p} seed={i + 1} />
          ))}
        </div>
      </section>

      <section className="band">
        <div className="band-head">
          <h2>Photo</h2>
          <Link href="/photo">View all ›</Link>
        </div>
        <PhotoGrid photos={photos.slice(0, 6)} />
      </section>

      <section className="band rule">
        <div className="band-head">
          <h2>Video</h2>
          <Link href="/video">View all ›</Link>
        </div>
        <div className="items">
          {videos.slice(0, 3).map((v, i) => (
            <VideoCard key={i} v={v} seed={i} />
          ))}
        </div>
      </section>
    </>
  );
}
