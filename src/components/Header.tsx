"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { LocaleSwitcher } from "./LocaleSwitcher";
import { Brand, ButtonLink } from "./Ui";
import { localePath } from "@/lib/url";

const DESKTOP = [["/product", "Product"], ["/how-it-works", "How it works"], ["/supported-crops", "Supported crops"], ["/resources", "Resources"], ["/about", "About"]] as const;
const MOBILE = [...DESKTOP.slice(0, 3), ["/languages", "Languages"], ["/resources", "Resources"], ["/about", "About"], ["/contact", "Contact"]] as const;

export function Header({ locale }: { locale: string }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const id = useId();
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="site-header">
      <div className="header-inner container">
        <Brand locale={locale} />
        <nav className="desktop-nav" aria-label="Main navigation">
          {DESKTOP.map(([p, l]) => <Link key={p} href={localePath(locale, p)} aria-current={pathname === localePath(locale, p) ? "page" : undefined}>{l}</Link>)}
        </nav>
        <div className="header-actions">
          <LocaleSwitcher locale={locale} />
          <ButtonLink href={localePath(locale, "/how-it-works")} small className="header-cta">Explore Fasal Dost</ButtonLink>
          <button type="button" className="mobile-menu-toggle" aria-label={open ? "Close navigation" : "Open navigation"} aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}><span /><span /></button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav id={id} className="mobile-nav" aria-label="Mobile navigation" initial={reduce ? false : { opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.18 }}>
            {MOBILE.map(([p, l]) => <Link key={p + l} href={localePath(locale, p)} onClick={() => setOpen(false)}>{l}</Link>)}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
