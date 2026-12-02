"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { site } from "@/content/site";
import { BikeIcon, CameraIcon, FilmIcon, MailIcon, ShirtIcon, FolderIcon } from "./Icons";

export const apps = [
  { href: "/photo", label: "Photo", icon: <CameraIcon size={16} /> },
  { href: "/video", label: "Video", icon: <FilmIcon size={16} /> },
  { href: "/bmx", label: "BMX", icon: <BikeIcon size={16} /> },
  { href: "/shop", label: "Shop", icon: <ShirtIcon size={16} /> },
];

function Clock() {
  const [t, setT] = useState("");
  useEffect(() => {
    const tick = () =>
      setT(new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }));
    tick();
    const id = setInterval(tick, 15000);
    return () => clearInterval(id);
  }, []);
  return <span className="tray bevel-in">{t}</span>;
}

export default function Taskbar() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, [open]);

  return (
    <div className="taskbar" ref={ref}>
      {open && (
        <div className="startmenu win">
          <div className="startmenu-side">
            <span>LIGHT MORE DARK</span>
          </div>
          <ul>
            <li>
              <Link href="/">
                <FolderIcon size={24} /> Desktop
              </Link>
            </li>
            {apps.map((a) => (
              <li key={a.href}>
                <Link href={a.href}>
                  <span className="sm-icon">{a.icon}</span> {a.label}
                </Link>
              </li>
            ))}
            <li className="sep" />
            {site.socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noreferrer">
                  <span className="sm-icon">↗</span> {s.label}
                </a>
              </li>
            ))}
            <li>
              <a href={`mailto:${site.email}`}>
                <MailIcon size={24} /> Contact
              </a>
            </li>
          </ul>
        </div>
      )}
      <button
        className={`btn start ${open ? "pressed" : ""}`}
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
      >
        <Image src="/brand/plant.png" alt="" width={20} height={18} />
        <b>LMD</b>
      </button>
      <div className="tasks">
        {apps.map((a) => (
          <Link
            key={a.href}
            href={a.href}
            className={`btn task ${path.startsWith(a.href) ? "pressed" : ""}`}
          >
            {a.icon}
            <span>{a.label}</span>
          </Link>
        ))}
      </div>
      <Clock />
    </div>
  );
}
