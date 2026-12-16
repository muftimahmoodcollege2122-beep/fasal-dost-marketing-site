import type { Metadata } from "next";
import Image from "next/image";
import { ScanSearch, Sprout, History, Eye, Layers, MapPin, Search, FlaskConical, ListChecks, ShieldCheck, Languages as LangIcon, Handshake } from "lucide-react";
import { Cta, ButtonLink, Eyebrow, FeatureCard, FeatureGrid, PageHero, SectionHead, Steps, TextLink, LegalDraft } from "@/components/Ui";
import { Reveal } from "@/components/Reveal";
import { pageMetadata } from "@/lib/metadata";
import { localePath } from "@/lib/url";
type P = { params: Promise<{ locale: string }> };
export async function generateMetadata({ params }: P): Promise<Metadata> { return pageMetadata((await params).locale, "about"); }
export default async function Page({ params }: P) {
  const { locale } = await params; const L = (p: string) => localePath(locale, p);
  return (<>
    <PageHero locale={locale} eyebrow="ABOUT FASAL DOST" crumb="About" title="A product built around a simple question: what is happening to this plant?" copy="Fasal Dost is an image-based plant identification and plant-health product being developed to make an initial investigation easier to access." />
    <section className="section"><div className="container two-col">
      <Reveal><div>
        <Eyebrow>WHY WE ARE BUILDING IT</Eyebrow>
        <h2 className="section-title">Start with what the grower can see.</h2>
        <p className="large-copy">A photograph can be the beginning of a useful conversation about a plant. Fasal Dost is designed to help people examine visible features and possible concerns without pretending that an image can answer every question.</p>
        <p className="body-copy">The product begins with a focused image-based experience. The broader agricultural vision is a long-term direction, not a claim about capabilities available today.</p>
      </div></Reveal>
      <Image className="editorial-image" src="/images/hero-plant-inspection.webp" alt="Hands examining a crop leaf" width={1536} height={1024} sizes="(min-width: 760px) 560px, 100vw" style={{ objectPosition: "60% 55%" }} />
    </div></section>
    <section className="section section-muted"><div className="container">
      <SectionHead eyebrow="OUR APPROACH" title="Useful technology should be understandable." copy="We want the product to be approachable for people with different crops, languages, devices and levels of technical experience." />
      <FeatureGrid>
        <FeatureCard icon="01" title="Clarity" copy="Explain what the image analysis suggests and where uncertainty remains." />
        <FeatureCard icon="02" title="Respect" copy="Give people control over account information, images and optional location permissions." />
        <FeatureCard icon="03" title="Practicality" copy="Keep the first experience focused on a clear action and an understandable result." />
      </FeatureGrid>
    </div></section>
    <Cta locale={locale} title="Explore the product." copy="See the first capability Fasal Dost is being built around." href="/product" label="Explore the product" />
  </>);
}
