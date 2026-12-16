import type { Metadata } from "next";
import Image from "next/image";
import { ScanSearch, Sprout, History, Eye, Layers, MapPin, Search, FlaskConical, ListChecks, ShieldCheck, Languages as LangIcon, Handshake } from "lucide-react";
import { Cta, ButtonLink, Eyebrow, FeatureCard, FeatureGrid, PageHero, SectionHead, Steps, TextLink, LegalDraft } from "@/components/Ui";
import { Reveal } from "@/components/Reveal";
import { pageMetadata } from "@/lib/metadata";
import { localePath } from "@/lib/url";
type P = { params: Promise<{ locale: string }> };
export async function generateMetadata({ params }: P): Promise<Metadata> { return pageMetadata((await params).locale, "languages"); }
import { LOCALES } from "@/lib/locales";
export default async function Page({ params }: P) {
  const { locale } = await params;
  return (<>
    <PageHero locale={locale} eyebrow="LANGUAGES" crumb="Languages" title="Agricultural technology should feel understandable." copy="Fasal Dost has identified twelve target interface languages. Publishing a language requires complete, reviewed translation, not just a translated menu." />
    <section className="section"><div className="container">
      <ul className="language-grid" style={{ listStyle: "none", margin: 0, padding: 0 }}>
        {LOCALES.map((l) => <li className="language-item" key={l.code}><span lang={l.code} dir={l.dir}>{l.native === l.name ? l.name : <>{l.name} / {l.native}</>}</span><small>{l.code}</small></li>)}
      </ul>
      <p className="form-note" style={{ marginTop: 20 }}>Arabic and Urdu require right-to-left layout support. Language availability may be staged according to translation review and product readiness.</p>
    </div></section>
    <Cta locale={locale} title="Explore the product experience." copy="Learn how the image-based workflow is designed." />
  </>);
}
