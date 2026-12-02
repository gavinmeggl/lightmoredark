import Link from "next/link";

export default function NotFound() {
  return (
    <div className="bsod">
      <p className="bsod-title"> LMD </p>
      <p>A fatal exception 404 has occurred. The page you requested could not be found.</p>
      <p>* It may have gone dark.</p>
      <p>* Press any link below to return to the light.</p>
      <p>
        <Link href="/">Return to desktop _</Link>
      </p>
    </div>
  );
}
