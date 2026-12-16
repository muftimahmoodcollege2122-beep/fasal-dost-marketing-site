import Link from "next/link";
export default function NotFound() {
  return (
    <section className="notfound"><div className="container" style={{ maxWidth: 560 }}>
      <div className="eyebrow">404</div>
      <h1 className="section-title">This page could not be found.</h1>
      <p className="body-copy">It may have moved, or the address may be incorrect.</p>
      <Link href="/en" className="button button-dark" style={{ marginTop: 24 }}>Back to home</Link>
    </div></section>
  );
}
