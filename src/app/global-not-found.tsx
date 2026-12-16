import "@/styles/globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Page not found | Fasal Dost", robots: { index: false } };

export default function GlobalNotFound() {
  return (
    <html lang="en" dir="ltr">
      <body>
        <main className="notfound"><div className="container" style={{ maxWidth: 560 }}>
          <div className="eyebrow">404</div>
          <h1 className="section-title">This page could not be found.</h1>
          <p className="body-copy">It may have moved, or the address may be incorrect.</p>
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
          <a href="/en" className="button button-dark" style={{ marginTop: 24 }}>Back to home</a>
        </div></main>
      </body>
    </html>
  );
}
