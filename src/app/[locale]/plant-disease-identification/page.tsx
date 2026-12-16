import type { Metadata } from "next";
import Image from "next/image";
import { ScanSearch, Sprout, History, Eye, Layers, MapPin, Search, FlaskConical, ListChecks, ShieldCheck, Languages as LangIcon, Handshake } from "lucide-react";
import { Cta, ButtonLink, Eyebrow, FeatureCard, FeatureGrid, PageHero, SectionHead, Steps, TextLink, LegalDraft } from "@/components/Ui";
import { Reveal } from "@/components/Reveal";
import { pageMetadata } from "@/lib/metadata";
import { localePath } from "@/lib/url";
type P = { params: Promise<{ locale: string }> };
export async function generateMetadata({ params }: P): Promise<Metadata> { return pageMetadata((await params).locale, "plant-disease-identification"); }
export default async function Page({ params }: P) {
  const { locale } = await params;
  return (<>
    <PageHero locale={locale} eyebrow="PLANT DISEASE IDENTIFICATION" crumb="Plant disease identification" title="Understand possible signs of plant-health problems." copy="Fasal Dost is being built to analyze visible plant symptoms from an image and help users explore possible explanations." />
    <section className="section"><div className="container">
      <SectionHead eyebrow="WHAT THE SYSTEM MAY EXAMINE" title="A visible symptom is a clue, not a complete diagnosis." copy="The system may assess patterns that look consistent with disease, pest damage, nutrient issues or other plant stress. The exact supported coverage must be validated." />
      <FeatureGrid>
        <FeatureCard icon={<Eye />} title="Visible symptoms" copy="Spots, discoloration, holes, wilting, lesions and other visible changes." />
        <FeatureCard icon={<Layers />} title="Possible causes" copy="A ranked assessment of possible explanations where the system has sufficient evidence." />
        <FeatureCard icon={<ListChecks />} title="Next steps" copy="Practical follow-up guidance when supported by reviewed knowledge and local context." />
      </FeatureGrid>
    </div></section>
    <section className="section section-muted"><div className="container content-wrap prose">
      <h2>How to interpret an AI result</h2>
      <p>An image-based result can help with initial investigation, but it cannot always distinguish visually similar conditions. A confidence value is meaningful only when its calibration and evaluation method are understood.</p>
      <h2>When to seek expert advice</h2>
      <p>Seek advice from a qualified local agronomist or plant-health professional when the symptoms are spreading, the crop is high-value, the suggested treatment has safety or regulatory implications, or the result is uncertain.</p>
      <h2>Treatment information</h2>
      <p>Any pesticide or chemical guidance must be appropriate to the crop, target condition and local registration requirements. An AI result does not guarantee a cure.</p>
    </div></section>
    <Cta locale={locale} title="See how an image is assessed." copy="Review the Fasal Dost workflow from image selection to result." />
  </>);
}
