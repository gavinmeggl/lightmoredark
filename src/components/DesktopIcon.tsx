import Link from "next/link";

export default function DesktopIcon({
  href,
  label,
  icon,
  external = false,
}: {
  href: string;
  label: string;
  icon: React.ReactNode;
  external?: boolean;
}) {
  const inner = (
    <>
      <span className="dicon-img">{icon}</span>
      <span className="dicon-label">{label}</span>
    </>
  );
  return external ? (
    <a href={href} className="dicon">
      {inner}
    </a>
  ) : (
    <Link href={href} className="dicon">
      {inner}
    </Link>
  );
}
