import Link from "next/link";
import Image from "next/image";
import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "./Reveal";
import { JsonLd } from "./JsonLd";
import { SITE_NAME } from "@/lib/site";
import { absoluteUrl, localePath } from "@/lib/url";

export function Brand({ locale, footer }: { locale: string; footer?: boolean }) {
  return (
    <Link className={`brand${footer ? " brand-footer" : ""}`} href={localePath(locale)} aria-label="Fasal Dost home">
      <Image src="/brand-mark.svg" alt="" width={30} height={30} />
      <span>fasal dost</span>
    </Link>
  );
}

export function ButtonLink({ href, children, kind = "dark", small, className = "" }: { href: string; children: ReactNode; kind?: "dark" | "light"; small?: boolean; className?: string }) {
  return <Link href={href} className={`button button-${kind}${small ? " button-small" : ""} ${className}`}>{children}</Link>;
}

export function TextLink({ href, children }: { href: string; children: ReactNode }) {
  return <Link className="text-link" href={href}>{children}<ArrowUpRight aria-hidden size={14} className="rtl:-scale-x-100" /></Link>;
}

export const Eyebrow = ({ children }: { children: ReactNode }) => <div className="eyebrow">{children}</div>;

export function SectionHead({ eyebrow, title, copy }: { eyebrow: string; title: string; copy?: string }) {
  return (
    <Reveal>
      <div className="section-head">
        <div><Eyebrow>{eyebrow}</Eyebrow><h2 className="section-title">{title}</h2></div>
        {copy && <p>{copy}</p>}
      </div>
    </Reveal>
  );
}

export function FeatureCard({ icon, title, copy, href }: { icon: ReactNode; title: string; copy: string; href?: string }) {
  return (
    <article className="feature-card">
      <span className="feature-icon" aria-hidden>{icon}</span>
      <h3>{title}</h3>
      <p>{copy}</p>
      {href && <TextLink href={href}>Learn more</TextLink>}
    </article>
  );
}

export function FeatureGrid({ children }: { children: ReactNode }) {
  return <Reveal><div className="feature-grid">{children}</div></Reveal>;
}

export function Steps({ items }: { items: [string, string][] }) {
  return (
    <Reveal>
      <ol className="step-grid" style={{ listStyle: "none", padding: 0, margin: 0 }}>
        {items.map(([t, c], i) => (
          <li className="step-card" key={t}><span className="step-number">0{i + 1}</span><h3>{t}</h3><p>{c}</p></li>
        ))}
      </ol>
    </Reveal>
  );
}

export function Cta({ locale, title, copy, href = "/how-it-works", label = "Explore how it works" }: { locale: string; title: string; copy: string; href?: string; label?: string }) {
  return (
    <section className="section-tight">
      <div className="container">
        <Reveal><div className="cta-band"><div><h2>{title}</h2><p>{copy}</p></div><ButtonLink href={localePath(locale, href)} kind="light">{label}</ButtonLink></div></Reveal>
      </div>
    </section>
  );
}

export function PageHero({ locale, crumb, eyebrow, title, copy, trail }: { locale: string; crumb?: string; eyebrow: string; title: string; copy: string; trail?: { name: string; path: string }[] }) {
  const items = [{ name: "Home", path: "" }, ...(trail ?? []), { name: crumb ?? eyebrow, path: "" }];
  return (
    <section className="page-hero">
      <JsonLd data={{ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, ...(i < items.length - 1 ? { item: absoluteUrl(locale, it.path) } : {}) })) }} />
      <div className="container">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <Link href={localePath(locale)}>Home</Link>
          {trail?.map((t) => <span key={t.path}> <span aria-hidden>/</span> <Link href={localePath(locale, t.path)}>{t.name}</Link></span>)}
          {" "}<span aria-hidden>/</span> <span aria-current="page">{crumb ?? eyebrow}</span>
        </nav>
        <div className="eyebrow hero-enter">{eyebrow}</div>
        <h1 className="hero-enter delay">{title}</h1>
        <p className="hero-enter delay-2">{copy}</p>
      </div>
    </section>
  );
}

export function LegalDraft({ children }: { children: ReactNode }) {
  return <div className="legal-draft" role="note">{children}</div>;
}

export { SITE_NAME };
