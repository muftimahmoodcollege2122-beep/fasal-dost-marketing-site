import type { Metadata } from "next";
import Image from "next/image";
import { ScanSearch, Sprout, History, Eye, Layers, MapPin, Search, FlaskConical, ListChecks, ShieldCheck, Languages as LangIcon, Handshake } from "lucide-react";
import { Cta, ButtonLink, Eyebrow, FeatureCard, FeatureGrid, PageHero, SectionHead, Steps, TextLink, LegalDraft } from "@/components/Ui";
import { Reveal } from "@/components/Reveal";
import { pageMetadata } from "@/lib/metadata";
import { localePath } from "@/lib/url";
type P = { params: Promise<{ locale: string }> };
export async function generateMetadata({ params }: P): Promise<Metadata> { return pageMetadata((await params).locale, "product"); }
export default async function Page({ params }: P) {
  const { locale } = await params; const L = (p: string) => localePath(locale, p);
  return (<>
    <PageHero locale={locale} eyebrow="PRODUCT" crumb="Product" title="One focused experience: understand a plant from an image." copy="Fasal Dost V1 is centred on plant identification and plant-disease identification from a photograph." />
    <section className="section"><div className="container">
      <SectionHead eyebrow="THE CORE EXPERIENCE" title="From an image to an informed next step." copy="The product combines image submission, AI-assisted analysis and a readable result. Its output is an assessment, not a guaranteed laboratory diagnosis." />
      <FeatureGrid>
        <FeatureCard icon={<ScanSearch />} title="Plant identification" copy="Explore a possible plant or crop identification from visible features." href={L("/plant-identification")} />
        <FeatureCard icon={<Sprout />} title="Plant-health assessment" copy="Review possible disease or other visible plant-health concerns." href={L("/plant-disease-identification")} />
        <FeatureCard icon={<History />} title="Scan history" copy="Access previously saved scan records through your account." href={L("/how-it-works")} />
      </FeatureGrid>
    </div></section>
    <section className="section section-muted"><div className="container two-col">
      <Reveal><div>
        <Eyebrow>DESIGNED FOR A SIMPLE FLOW</Eyebrow>
        <h2 className="section-title">A photo is the beginning, not the whole story.</h2>
        <p className="large-copy">Image quality, plant part, growing conditions and symptoms can all affect what a model can identify. Fasal Dost should make those limits visible and help users understand when more evidence is needed.</p>
        <TextLink href={L("/plant-disease-identification")}>Understand plant disease identification</TextLink>
      </div></Reveal>
      <Image className="editorial-image" src="/images/hero-plant-inspection.webp" alt="A plant leaf being examined in the field" width={1536} height={1024} sizes="(min-width: 760px) 560px, 100vw" style={{ objectPosition: "45% 50%" }} />
    </div></section>
    <Cta locale={locale} title="See the experience step by step." copy="Explore how a scan moves through the Fasal Dost experience." />
  </>);
}
