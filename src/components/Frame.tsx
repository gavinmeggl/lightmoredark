"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { site } from "@/content/site";

const tabs = [
  { href: "/", label: "Home" },
  { href: "/photo", label: "Photo" },
  { href: "/video", label: "Video" },
  { href: "/bmx", label: "BMX" },
  { href: "/shop", label: "Shop" },
];

// The fixed "screen" frame: speckled margins, top announcement bar, bottom tab bar.
export default function Frame() {
  const path = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  // Keep the active tab in view on small screens.
  useEffect(() => {
    navRef.current?.querySelector(".tab.on")?.scrollIntoView({ inline: "nearest", block: "nearest" });
  }, [path]);

  const active = (href: string) => (href === "/" ? path === "/" : path.startsWith(href));

  return (
    <>
      <div className="edge edge-t" aria-hidden="true" />
      <div className="edge edge-b" aria-hidden="true" />
      <div className="edge edge-l" aria-hidden="true" />
      <div className="edge edge-r" aria-hidden="true" />

      <div className={`announce ${scrolled ? "dark" : ""}`}>{site.announcement}</div>

      <nav className="tabs" ref={navRef} aria-label="Main">
        {tabs.map((t) => (
          <Link key={t.href} href={t.href} className={`tab ${active(t.href) ? "on" : ""}`}>
            {t.label}
          </Link>
        ))}
        <a
          className="tab tab-end"
          href={`https://www.instagram.com/${site.instagram}/`}
          target="_blank"
          rel="noreferrer"
        >
          @{site.instagram} <span aria-hidden="true">↗</span>
        </a>
        <a className="tab" href={`mailto:${site.email}`}>
          Contact <span aria-hidden="true">›</span>
        </a>
      </nav>
    </>
  );
}
