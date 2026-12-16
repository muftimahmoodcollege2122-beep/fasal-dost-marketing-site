import type { Metadata } from "next";
import Image from "next/image";
import { ScanSearch, Sprout, History, Eye, Layers, MapPin, Search, FlaskConical, ListChecks, ShieldCheck, Languages as LangIcon, Handshake } from "lucide-react";
import { Cta, ButtonLink, Eyebrow, FeatureCard, FeatureGrid, PageHero, SectionHead, Steps, TextLink, LegalDraft } from "@/components/Ui";
import { Reveal } from "@/components/Reveal";
import { pageMetadata } from "@/lib/metadata";
import { localePath } from "@/lib/url";
type P = { params: Promise<{ locale: string }> };
export async function generateMetadata({ params }: P): Promise<Metadata> { return pageMetadata((await params).locale, "mission"); }
export default async function Page({ params }: P) {
  const { locale } = await params;
  return (<>
    <PageHero locale={locale} eyebrow="OUR MISSION" crumb="Our mission" title="Make useful plant-health understanding easier to reach." copy="We believe a helpful digital tool should meet people where they are: with a plant, a question and a need for clear next steps." />
    <section className="section"><div className="container content-wrap prose">
      <h2>Our starting point</h2>
      <p>Fasal Dost begins with image-based plant identification and plant-disease identification. The goal is to help a user move from a photograph to a more informed understanding of what may be happening.</p>
      <h2>Our principles</h2>
      <ul><li>Make the experience easy to understand.</li><li>Communicate AI uncertainty honestly.</li><li>Respect local languages and growing contexts.</li><li>Make privacy and user control part of the product.</li><li>Keep agricultural guidance grounded in appropriate evidence.</li></ul>
      <h2>A longer-term direction</h2>
      <p>Over time, Fasal Dost may explore ways to coordinate participants across the agricultural value chain, from upstream services and growers to downstream food businesses. This is a future vision, not a service currently offered by the V1 product.</p>
      <p>Fasal Dost intends to provide digital coordination rather than own farms, machinery, mills, restaurants or other physical operating assets.</p>
    </div></section>
    <Cta locale={locale} title="A focused first step." copy="Discover the plant-identification experience being developed for V1." href="/product" label="View the product" />
  </>);
}
