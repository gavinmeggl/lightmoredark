import Link from "next/link";
import { Emblem } from "@/components/Logo";

export default function NotFound() {
  return (
    <section className="hero">
      <Emblem size={200} />
      <h1 className="hero-title">404 — Too dark in here</h1>
      <Link href="/" className="cta">
        Back to the light
      </Link>
    </section>
  );
}
