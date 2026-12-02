import type { Metadata } from "next";
import { Pixelify_Sans, VT323 } from "next/font/google";
import Frame from "@/components/Frame";
import { site } from "@/content/site";
import "./globals.css";

const pixel = Pixelify_Sans({ weight: ["400", "700"], subsets: ["latin"], variable: "--font-pixel" });
const digits = VT323({ weight: "400", subsets: ["latin"], variable: "--font-digits" });

export const metadata: Metadata = {
  title: { default: site.name, template: `%s — ${site.name}` },
  description: site.tagline,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${pixel.variable} ${digits.variable}`}>
      <body>
        <Frame />
        <main className="screen">{children}</main>
      </body>
    </html>
  );
}
