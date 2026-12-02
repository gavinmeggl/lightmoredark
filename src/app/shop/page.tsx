import ProductCard from "@/components/ProductCard";
import Window from "@/components/Window";
import { ShirtIcon } from "@/components/Icons";
import { products, shopOpen } from "@/content/site";

export const metadata = { title: "Shop" };

export default function ShopPage() {
  return (
    <Window
      title={shopOpen ? "Shop" : "Shop — Coming Soon"}
      icon={<ShirtIcon size={16} />}
      address="C:\LMD\Shop"
      closeHref="/"
      status={
        <span>
          {products.length} object(s) — {shopOpen ? "limited runs, when it's gone it's gone" : "first drop isn't out yet, preview only"}
        </span>
      }
      className="page-win"
    >
      <div className="grid products">
        {products.map((p, i) => (
          <ProductCard key={p.slug} p={p} seed={i + 1} />
        ))}
      </div>
    </Window>
  );
}
