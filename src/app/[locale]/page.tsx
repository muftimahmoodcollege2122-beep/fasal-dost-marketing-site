import type { Metadata } from "next";
import Image from "next/image";
import { History, ScanSearch, Sprout } from "lucide-react";
import { Cta, ButtonLink, Eyebrow, FeatureCard, FeatureGrid, SectionHead, Steps, TextLink } from "@/components/Ui";
import { Reveal } from "@/components/Reveal";
import { CROPS } from "@/content/crops";
import { pageMetadata } from "@/lib/metadata";
import { localePath } from "@/lib/url";

type P = { params: Promise<{ locale: string }> };
export async function generateMetadata({ params }: P): Promise<Metadata> { return { ...pageMetadata((await params).locale, "home"), title: { absolute: "Fasal Dost — Understand your plants" } }; }

export default async function Home({ params }: P) {
  const { locale } = await params;
  const L = (p: string) => localePath(locale, p);
  return (
    <>
      <section className="hero"><div className="container hero-grid">
        <div>
          <div className="eyebrow hero-enter">PLANT IDENTIFICATION · PLANT HEALTH</div>
          <h1 className="hero-enter delay">A clearer way to understand your plants.</h1>
          <p className="hero-copy hero-enter delay">Start with a photograph. Explore what your plant may be showing and understand the next questions to ask.</p>
          <div className="hero-actions hero-enter delay-2">
            <ButtonLink href={L("/how-it-works")}>See how it works</ButtonLink>
            <ButtonLink href={L("/supported-crops")} kind="light">Explore supported crops</ButtonLink>
          </div>
          <div className="hero-note hero-enter delay-2">Made for people who grow.</div>
        </div>
        <div className="hero-image-wrap hero-enter delay">
          <Image className="hero-image" src="/images/hero-plant-inspection.webp" alt="A grower carefully examining a leaf in a field" width={1536} height={1024} priority sizes="(min-width: 980px) 560px, 100vw" />
          <div className="image-caption">A closer look can be a useful first step.</div>
        </div>
      </div></section>

      <section className="section section-muted"><div className="container">
        <SectionHead eyebrow="A PRACTICAL FIRST STEP" title="When something looks different, start by looking closer." copy="Plant health questions can be difficult to assess from a distance. Fasal Dost begins with the image and helps make the next step clearer." />
        <FeatureGrid>
          <FeatureCard icon={<ScanSearch />} title="Identify a plant" copy="Explore possible plant identification from a photograph." href={L("/plant-identification")} />
          <FeatureCard icon={<Sprout />} title="Explore plant health" copy="Review possible visible disease or health concerns." href={L("/plant-disease-identification")} />
          <FeatureCard icon={<History />} title="Keep a record" copy="Return to your saved scan history when signed in." href={L("/product")} />
        </FeatureGrid>
      </div></section>

      <section className="section"><div className="container">
        <SectionHead eyebrow="HOW IT WORKS" title="A simple flow, from photo to understanding." copy="The experience is designed to stay focused. You provide an image; Fasal Dost helps you explore what it may show." />
        <Steps items={[["Take or choose a photo", "Use your camera or select a clear plant image from your gallery."], ["Submit the image", "Review the photo and send it for image analysis."], ["Review the result", "Read the identification or possible plant-health assessment, including uncertainty."], ["Keep your history", "Return to your saved scan and its result later."]]} />
      </div></section>

      <section className="section section-muted"><div className="container">
        <SectionHead eyebrow="PLANT COVERAGE" title="Built around the plants people grow." copy="Explore the initial crop picker and its supported options. Coverage can vary by crop, disease and image conditions." />
        <Reveal><div className="crop-grid">{CROPS.slice(0, 10).map((c, i) => <div className="crop-item" key={c}><span className="crop-symbol" aria-hidden>{String(i + 1).padStart(2, "0")}</span>{c}</div>)}</div></Reveal>
        <TextLink href={L("/supported-crops")}>Explore all supported crop options</TextLink>
      </div></section>

      <section className="section"><div className="container two-col">
        <Reveal><div>
          <Eyebrow>DESIGNED FOR DIFFERENT GROWING JOURNEYS</Eyebrow>
          <h2 className="section-title">A useful starting point, wherever you grow.</h2>
          <p className="large-copy">Fasal Dost is being shaped for growers, plant enthusiasts and agricultural professionals across different regions and languages.</p>
          <TextLink href={L("/languages")}>Explore language support</TextLink>
        </div></Reveal>
        <Image className="editorial-image" src="/images/hero-plant-inspection.webp" alt="Close inspection of a plant leaf by hand" width={1536} height={1024} sizes="(min-width: 760px) 560px, 100vw" style={{ objectPosition: "40% 55%" }} />
      </div></section>

      <Cta locale={locale} title="Take a closer look." copy="Learn how Fasal Dost approaches plant identification and plant-health assessment." />
    </>
  );
}
