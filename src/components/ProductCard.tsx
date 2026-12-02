import Link from "next/link";
import Media from "./Media";
import { currency, shopOpen, type Product } from "@/content/site";

export default function ProductCard({ p, seed = 0 }: { p: Product; seed?: number }) {
  return (
    <Link href={`/shop/${p.slug}`} className="card">
      <div className="pills">
        {!shopOpen && <span className="pill blue">Coming soon</span>}
        {shopOpen && p.soldOut && <span className="pill red">Sold out</span>}
        {p.tag && <span className="pill green">{p.tag}</span>}
      </div>
      <div className="card-img">
        <Media src={p.images[0]} alt={p.name} seed={seed} sizes="(max-width: 700px) 50vw, 25vw" />
      </div>
      <h3 className="card-title">{p.name}</h3>
      <p className="card-sub">{p.colorway}</p>
      <p className="card-price">
        {currency}
        {p.price}
      </p>
    </Link>
  );
}
