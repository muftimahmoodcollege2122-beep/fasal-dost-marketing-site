import Link from "next/link";
import { SITE_NAME } from "@/lib/site";
import { localePath } from "@/lib/url";

const cols = [
  { title: "Product", links: [["/product", "Overview"], ["/how-it-works", "How it works"], ["/plant-identification", "Plant identification"], ["/plant-disease-identification", "Plant disease identification"], ["/supported-crops", "Supported crops"], ["/supported-languages", "Languages"]] },
  { title: "Company", links: [["/about", "About"], ["/mission", "Mission"], ["/resources", "Resources"], ["/faq", "FAQ"], ["/contact", "Contact"]] },
  { title: "Legal", links: [["/privacy", "Privacy Policy"], ["/terms", "Terms of Service"]] },
] as const;

export function Footer({ locale }: { locale: string }) {
  return (
    <footer className="border-t border-line bg-surface">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-[1.4fr_repeat(3,1fr)]">
        <div>
          <p className="text-lg font-bold text-ink">{SITE_NAME}</p>
          <p className="mt-3 max-w-xs text-sm leading-6 text-muted">Plant identification and plant disease identification from a photo. Results are guidance, not guarantees.</p>
        </div>
        {cols.map((c) => (
          <nav key={c.title} aria-label={c.title}>
            <p className="text-sm font-semibold text-ink">{c.title}</p>
            <ul className="mt-4 space-y-3">
              {c.links.map(([p, l]) => <li key={p}><Link href={localePath(locale, p)} className="text-sm text-muted hover:text-ink">{l}</Link></li>)}
            </ul>
          </nav>
        ))}
      </div>
      <div className="border-t border-line py-6 text-center text-xs text-muted">© {new Date().getFullYear()} {SITE_NAME}. All rights reserved.</div>
    </footer>
  );
}
