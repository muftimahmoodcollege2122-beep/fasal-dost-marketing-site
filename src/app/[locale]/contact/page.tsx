import type { Metadata } from "next";
import Image from "next/image";
import { ScanSearch, Sprout, History, Eye, Layers, MapPin, Search, FlaskConical, ListChecks, ShieldCheck, Languages as LangIcon, Handshake } from "lucide-react";
import { Cta, ButtonLink, Eyebrow, FeatureCard, FeatureGrid, PageHero, SectionHead, Steps, TextLink, LegalDraft } from "@/components/Ui";
import { Reveal } from "@/components/Reveal";
import { pageMetadata } from "@/lib/metadata";
import { localePath } from "@/lib/url";
type P = { params: Promise<{ locale: string }> };
export async function generateMetadata({ params }: P): Promise<Metadata> { return pageMetadata((await params).locale, "contact"); }
import { ContactForm } from "@/components/ContactForm";
export default async function Page({ params }: P) {
  const { locale } = await params;
  return (<>
    <PageHero locale={locale} eyebrow="CONTACT" crumb="Contact" title="We would like to hear from you." copy="For product questions, feedback or general enquiries, send the team a message." />
    <section className="section"><div className="container contact-grid">
      <Reveal><div>
        <Eyebrow>GET IN TOUCH</Eyebrow>
        <h2 className="section-title">Tell us what you need help with.</h2>
        <p className="body-copy">Use the form for general enquiries. Do not include passwords, private account details, sensitive farm information or confidential images.</p>
      </div></Reveal>
      <ContactForm />
    </div></section>
  </>);
}
