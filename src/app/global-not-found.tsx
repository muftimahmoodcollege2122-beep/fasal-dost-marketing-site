import "@/styles/globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Page not found | Fasal Dost", robots: { index: false } };

export default function GlobalNotFound() {
  return (
    <html lang="en" dir="ltr">
      <body>
        <main className="mx-auto flex min-h-screen max-w-2xl flex-col justify-center px-6">
          <p className="text-sm font-semibold uppercase tracking-widest text-leaf">404</p>
          <h1 className="mt-3 text-4xl font-bold text-ink">Page not found</h1>
          <p className="mt-4 text-body">The page you requested does not exist or has moved.</p>
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
          <a href="/en" className="mt-8 inline-flex w-fit rounded-full bg-ink px-6 py-3 text-sm font-semibold text-paper">Back to home</a>
        </main>
      </body>
    </html>
  );
}
