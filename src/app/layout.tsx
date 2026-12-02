import type { Metadata } from "next";
import { VT323, Silkscreen } from "next/font/google";
import Taskbar from "@/components/Taskbar";
import { site } from "@/content/site";
import "./globals.css";

const pixel = VT323({ weight: "400", subsets: ["latin"], variable: "--font-pixel" });
const blocky = Silkscreen({ weight: ["400", "700"], subsets: ["latin"], variable: "--font-blocky" });

export const metadata: Metadata = {
  title: { default: site.name, template: `%s — ${site.name}` },
  description: site.tagline,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${pixel.variable} ${blocky.variable}`}>
      <body>
        <main className="desktop">{children}</main>
        <Taskbar />
      </body>
    </html>
  );
}
