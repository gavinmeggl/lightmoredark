import Link from "next/link";

// A classic beveled desktop window.
export default function Window({
  title,
  icon,
  children,
  menu = true,
  address,
  status,
  className = "",
  closeHref,
  bodyClass = "",
}: {
  title: string;
  icon?: React.ReactNode;
  children: React.ReactNode;
  menu?: boolean;
  address?: string;
  status?: React.ReactNode;
  className?: string;
  closeHref?: string;
  bodyClass?: string;
}) {
  return (
    <section className={`win ${className}`}>
      <div className="titlebar">
        <span className="titlebar-text">
          {icon}
          {title}
        </span>
        <span className="titlebar-btns" aria-hidden="true">
          <span className="tb-btn">_</span>
          <span className="tb-btn">□</span>
          {closeHref ? (
            <Link href={closeHref} className="tb-btn" aria-label="Close">
              ✕
            </Link>
          ) : (
            <span className="tb-btn">✕</span>
          )}
        </span>
      </div>
      {menu && (
        <div className="menubar" aria-hidden="true">
          <span><u>F</u>ile</span>
          <span><u>E</u>dit</span>
          <span><u>V</u>iew</span>
          <span><u>H</u>elp</span>
        </div>
      )}
      {address && (
        <div className="addressbar">
          <span>Address</span>
          <div className="field">{address}</div>
        </div>
      )}
      <div className={`win-body ${bodyClass}`}>{children}</div>
      {status && <div className="statusbar">{status}</div>}
    </section>
  );
}
