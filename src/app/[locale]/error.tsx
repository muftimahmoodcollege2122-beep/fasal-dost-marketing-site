"use client";
export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <section className="notfound"><div className="container" style={{ maxWidth: 560 }}>
      <div className="eyebrow">ERROR</div>
      <h1 className="section-title">Something went wrong.</h1>
      <p className="body-copy">An unexpected error occurred. Please try again.</p>
      <button type="button" className="button button-dark" style={{ marginTop: 24 }} onClick={reset}>Try again</button>
    </div></section>
  );
}
