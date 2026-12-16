import type { Metadata } from "next";
import Image from "next/image";
import { ScanSearch, Sprout, History, Eye, Layers, MapPin, Search, FlaskConical, ListChecks, ShieldCheck, Languages as LangIcon, Handshake } from "lucide-react";
import { Cta, ButtonLink, Eyebrow, FeatureCard, FeatureGrid, PageHero, SectionHead, Steps, TextLink, LegalDraft } from "@/components/Ui";
import { Reveal } from "@/components/Reveal";
import { pageMetadata } from "@/lib/metadata";
import { localePath } from "@/lib/url";
type P = { params: Promise<{ locale: string }> };
export async function generateMetadata({ params }: P): Promise<Metadata> { return pageMetadata((await params).locale, "terms"); }
export default async function Page({ params }: P) {
  const { locale } = await params;
  return (<>
    <PageHero locale={locale} eyebrow="TERMS OF SERVICE" crumb="Terms of Service" title="A clear understanding of the website and its information." copy="This page is a legal-content layout template, not approved contractual terms." />
    <section className="section"><div className="container content-wrap prose">
      <LegalDraft><strong>NOT FOR PUBLICATION.</strong> Have qualified legal counsel prepare and review terms for the correct operating entity and jurisdictions before launch.</LegalDraft>
      <h2>Website purpose</h2><p>Describe the marketing website, its informational purpose and any interactive features actually provided.</p>
      <h2>Information and AI statements</h2><p>Explain that marketing content is general information. Product descriptions must not imply that AI-generated plant assessments are guaranteed, professionally certified or a substitute for local expert advice.</p>
      <h2>Intellectual property</h2><p>Identify ownership and licensed use of the website, brand assets, editorial content and photography.</p>
      <h2>Third-party services</h2><p>Document relevant external services and links.</p>
      <h2>Limitations and governing terms</h2><p>Have counsel determine appropriate liability language, governing law, dispute process and mandatory consumer rights.</p>
    </div></section>
  </>);
}
