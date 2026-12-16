import { Info } from "lucide-react";
export function Notice({ children }: { children: React.ReactNode }) {
  return <aside className="flex gap-3 rounded-xl border border-line bg-surface p-5 text-sm leading-6 text-body"><Info aria-hidden className="mt-0.5 size-5 shrink-0 text-ink" /><div>{children}</div></aside>;
}
