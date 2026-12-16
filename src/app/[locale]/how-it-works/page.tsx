import type { Metadata } from "next";
import Image from "next/image";
import { ScanSearch, Sprout, History, Eye, Layers, MapPin, Search, FlaskConical, ListChecks, ShieldCheck, Languages as LangIcon, Handshake } from "lucide-react";
import { Cta, ButtonLink, Eyebrow, FeatureCard, FeatureGrid, PageHero, SectionHead, Steps, TextLink, LegalDraft } from "@/components/Ui";
import { Reveal } from "@/components/Reveal";
import { pageMetadata } from "@/lib/metadata";
import { localePath } from "@/lib/url";
type P = { params: Promise<{ locale: string }> };
export async function generateMetadata({ params }: P): Promise<Metadata> { return pageMetadata((await params).locale, "how-it-works"); }
import { PhotoChecklist } from "@/components/PhotoChecklist";
export default async function Page({ params }: P) {
  const { locale } = await params; const L = (p: string) => localePath(locale, p);
  return (<>
    <PageHero locale={locale} eyebrow="HOW IT WORKS" crumb="How it works" title="A straightforward journey from photograph to result." copy="Fasal Dost is designed to make the first step simple while keeping the result understandable and honest about uncertainty." />
    <section className="section"><div className="container">
      <Steps items={[["Choose your image", "Take a new photo or select an existing plant image from your device."], ["Review and submit", "Check that the image is clear and shows the relevant part of the plant."], ["Image analysis", "The system analyzes visible features and returns an identification or possible plant-health assessment."], ["Understand the result", "Review the result and any available explanation, limitations or next steps."]]} />
    </div></section>
    <section className="section section-muted"><div className="container two-col" style={{ alignItems: "start" }}>
      <Reveal><div className="prose" style={{ maxWidth: 520 }}>
        <Eyebrow>IMAGE QUALITY</Eyebrow>
        <h2 className="section-title" style={{ marginBottom: 20 }}>What helps produce a useful image?</h2>
        <p>Use good, even lighting where possible, keep the plant part in focus and include the full affected area rather than an extreme close-up only. For complex cases, more than one view may be useful if the app supports it.</p>
        <h3>What happens if the image is unclear?</h3>
        <p>The product should say when the image is blurry, incomplete, outside its supported scope or insufficient for a reliable assessment. It should offer a retake or another helpful next step rather than inventing a result.</p>
        <TextLink href={L("/resources/clear-plant-photo")}>Read the photo guide</TextLink>
      </div></Reveal>
      <Reveal><PhotoChecklist /></Reveal>
    </div></section>
    <Cta locale={locale} title="Ready to learn more?" copy="Explore plant and plant-health identification in more detail." href="/product" label="Explore the product" />
  </>);
}
