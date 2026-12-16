import type { Metadata } from "next";
import Image from "next/image";
import { ScanSearch, Sprout, History, Eye, Layers, MapPin, Search, FlaskConical, ListChecks, ShieldCheck, Languages as LangIcon, Handshake } from "lucide-react";
import { Cta, ButtonLink, Eyebrow, FeatureCard, FeatureGrid, PageHero, SectionHead, Steps, TextLink, LegalDraft } from "@/components/Ui";
import { Reveal } from "@/components/Reveal";
import { pageMetadata } from "@/lib/metadata";
import { localePath } from "@/lib/url";
type P = { params: Promise<{ locale: string }> };
export async function generateMetadata({ params }: P): Promise<Metadata> { return pageMetadata((await params).locale, "faq"); }
import { FaqList } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { FAQ } from "@/content/faq";
export default async function Page({ params }: P) {
  const { locale } = await params;
  return (<>
    <JsonLd data={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }} />
    <PageHero locale={locale} eyebrow="FREQUENTLY ASKED QUESTIONS" crumb="FAQ" title="Clear answers before you get started." copy="A few useful details about the product, image analysis and privacy." />
    <section className="section"><div className="container content-wrap"><FaqList items={FAQ} /></div></section>
    <Cta locale={locale} title="Still have a question?" copy="Send the team a message and tell us what you need to know." href="/contact" label="Contact us" />
  </>);
}
