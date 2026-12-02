import Image from "next/image";
import Link from "next/link";
import DesktopIcon from "@/components/DesktopIcon";
import { BikeIcon, CameraIcon, DocIcon, FilmIcon, MailIcon, ShirtIcon } from "@/components/Icons";
import { Emblem, Wordmark } from "@/components/Logo";
import ProductCard from "@/components/ProductCard";
import Ticker from "@/components/Ticker";
import WelcomeDialog from "@/components/WelcomeDialog";
import Window from "@/components/Window";
import { products, shopOpen, site } from "@/content/site";

export default function Home() {
  return (
    <>
      <WelcomeDialog />
      <div className="home">
        <nav className="icons" aria-label="Sections">
          <DesktopIcon href="/photo" label="My Photos" icon={<CameraIcon size={40} />} />
          <DesktopIcon href="/video" label="Videos" icon={<FilmIcon size={40} />} />
          <DesktopIcon href="/bmx" label="BMX" icon={<BikeIcon size={40} />} />
          <DesktopIcon href="/shop" label="Shop" icon={<ShirtIcon size={40} />} />
          <DesktopIcon href={`mailto:${site.email}`} external label="Contact" icon={<MailIcon size={40} />} />
        </nav>

        <div className="home-windows">
          <Window
            title="Welcome to Light More Dark"
            className="welcome"
            menu={false}
            status={<Ticker />}
          >
            <div className="welcome-inner">
              <div className="welcome-emblem">
                <Emblem size={300} priority />
              </div>
              <Wordmark variant="rgb" width={900} priority className="welcome-wordmark" />
              <p className="welcome-tag">{site.tagline}</p>
              <div className="row">
                <Link href="/photo" className="btn big">
                  Enter ▸
                </Link>
                <Link href="/shop" className="btn big">
                  {shopOpen ? "Shop" : "Shop (coming soon)"}
                </Link>
              </div>
            </div>
          </Window>

          <div className="home-side">
            <Window title="readme.txt" icon={<DocIcon size={16} />} menu={false}>
              <div className="notepad">
                <p>LIGHT MORE DARK</p>
                <p>A collective.</p>
                <p>&gt; photo<br />&gt; video<br />&gt; bmx<br />&gt; cloth</p>
                <p>{shopOpen ? "Shop is open." : "First drop: coming soon."}</p>
                <p className="blink">_</p>
              </div>
            </Window>
            <Window title="lightmoredark.bmp" menu={false} bodyClass="paint">
              <Image src="/brand/stack-fade.png" alt="Light More Dark" width={1479} height={670} className="fill-img" />
            </Window>
          </div>
        </div>

        <Window
          title={shopOpen ? "Shop.exe" : "Shop.exe — Coming Soon"}
          icon={<ShirtIcon size={16} />}
          address="C:\LMD\Shop"
          status={<span>{products.length} object(s)</span>}
          className="home-shop"
        >
          <div className="grid products">
            {products.slice(0, 4).map((p, i) => (
              <ProductCard key={p.slug} p={p} seed={i + 1} />
            ))}
          </div>
        </Window>
      </div>
    </>
  );
}
