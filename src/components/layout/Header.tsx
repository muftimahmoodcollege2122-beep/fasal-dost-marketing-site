"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { ROUTES, SITE_NAME } from "@/lib/site";
import { localePath } from "@/lib/url";

export function Header({ locale }: { locale: string }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);
  const nav = ROUTES.filter((r) => r.inNav);
  const isActive = (p: string) => pathname === localePath(locale, p);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <Link href={localePath(locale)} className="text-lg font-bold tracking-tight text-ink">{SITE_NAME}</Link>
        <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
          {nav.map((r) => (
            <Link key={r.key} href={localePath(locale, r.path)} aria-current={isActive(r.path) ? "page" : undefined} className={`text-sm font-medium transition hover:text-ink ${isActive(r.path) ? "text-ink" : "text-muted"}`}>{r.label}</Link>
          ))}
          <Link href={localePath(locale, "/contact")} className="rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-paper hover:bg-ink-soft">Contact</Link>
        </nav>
        <button type="button" className="inline-flex size-11 items-center justify-center rounded-full lg:hidden" aria-expanded={open} aria-controls="mobile-nav" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>
          {open ? <X aria-hidden /> : <Menu aria-hidden />}
        </button>
      </div>
      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="border-t border-line bg-paper px-5 pb-6 lg:hidden">
          <ul className="divide-y divide-line">
            {[...nav, ROUTES.find((r) => r.key === "contact")!].map((r) => (
              <li key={r.key}><Link href={localePath(locale, r.path)} onClick={() => setOpen(false)} className="block py-4 text-base font-medium text-ink">{r.label}</Link></li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
