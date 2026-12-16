import Link from "next/link";
import { Brand } from "./Ui";
import { localePath } from "@/lib/url";

const COLS: { title: string; links: [string, string][] }[] = [
  { title: "Explore", links: [["/product", "Product"], ["/how-it-works", "How it works"], ["/supported-crops", "Supported crops"], ["/languages", "Languages"]] },
  { title: "Discover", links: [["/about", "About"], ["/mission", "Our mission"], ["/resources", "Resources"], ["/faq", "FAQs"]] },
  { title: "Information", links: [["/contact", "Contact"], ["/privacy-policy", "Privacy"], ["/terms", "Terms"]] },
];

export function Footer({ locale }: { locale: string }) {
  return (
    <footer className="site-footer">
      <div className="container footer-top">
        <div className="footer-brand-block"><Brand locale={locale} footer /><p>A clearer way to understand the plants you grow.</p></div>
        {COLS.map((c) => (
          <nav className="footer-col" key={c.title} aria-label={c.title}>
            <h2>{c.title}</h2>
            {c.links.map(([p, l]) => <Link key={p} href={localePath(locale, p)}>{l}</Link>)}
          </nav>
        ))}
      </div>
      <div className="container footer-bottom"><span>© {new Date().getFullYear()} Fasal Dost</span><span>Made for people who grow.</span></div>
    </footer>
  );
}
