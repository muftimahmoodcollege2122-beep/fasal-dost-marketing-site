import type { ReactNode } from "react";

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-6xl px-5 sm:px-8 ${className}`}>{children}</div>;
}

export function Section({ children, className = "", id, tone = "paper" }: { children: ReactNode; className?: string; id?: string; tone?: "paper" | "surface" | "ink" }) {
  const tones = { paper: "bg-paper", surface: "bg-surface", ink: "bg-ink text-paper" };
  return <section id={id} className={`py-(--spacing-section) ${tones[tone]} ${className}`}><Container>{children}</Container></section>;
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-leaf">{children}</p>;
}
