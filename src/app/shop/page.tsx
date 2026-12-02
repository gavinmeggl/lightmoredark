import ProductCard from "@/components/ProductCard";
import { products, shopOpen } from "@/content/site";

export const metadata = { title: "Shop" };

export default function ShopPage() {
  return (
    <section className="band speckle fill">
      <h1 className="page-title">{shopOpen ? "Shop" : "Shop — Coming Soon"}</h1>
      {!shopOpen && <p className="page-note">The first drop isn&apos;t out yet. Here&apos;s a preview.</p>}
      <div className="cards">
        {products.map((p, i) => (
          <ProductCard key={p.slug} p={p} seed={i + 1} />
        ))}
      </div>
    </section>
  );
}
