import { site } from "@/content/site";

// Scrolling marquee, styled like an old status bar.
export default function Ticker() {
  const items = [...site.ticker, ...site.ticker];
  return (
    <div className="ticker bevel-in" aria-hidden="true">
      <div className="ticker-track">
        {[0, 1].map((k) => (
          <span key={k} className="ticker-run">
            {items.map((t, i) => (
              <span key={i}>
                {t} <b>✦</b>{" "}
              </span>
            ))}
          </span>
        ))}
      </div>
    </div>
  );
}
