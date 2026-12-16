"use client";
export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="mx-auto max-w-2xl px-6 py-32">
      <h1 className="text-4xl font-bold text-ink">Something went wrong</h1>
      <p className="mt-4 text-body">An unexpected error occurred. Please try again.</p>
      <button onClick={reset} className="mt-8 rounded-full bg-ink px-6 py-3 text-sm font-semibold text-paper">Try again</button>
    </div>
  );
}
