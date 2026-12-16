import type { Metadata } from "next";
import Image from "next/image";
import { ScanSearch, Sprout, History, Eye, Layers, MapPin, Search, FlaskConical, ListChecks, ShieldCheck, Languages as LangIcon, Handshake } from "lucide-react";
import { Cta, ButtonLink, Eyebrow, FeatureCard, FeatureGrid, PageHero, SectionHead, Steps, TextLink, LegalDraft } from "@/components/Ui";
import { Reveal } from "@/components/Reveal";
import { pageMetadata } from "@/lib/metadata";
import { localePath } from "@/lib/url";
type P = { params: Promise<{ locale: string }> };
export async function generateMetadata({ params }: P): Promise<Metadata> { return pageMetadata((await params).locale, "plant-identification"); }
export default async function Page({ params }: P) {
  const { locale } = await params;
  return (<>
    <PageHero locale={locale} eyebrow="PLANT IDENTIFICATION" crumb="Plant identification" title="A closer look at the plant in your photograph." copy="Explore how image-based identification can help suggest what plant or crop may be shown." />
    <section className="section"><div className="container two-col">
      <Reveal><div>
        <Eyebrow>IDENTIFICATION FROM AN IMAGE</Eyebrow>
        <h2 className="section-title">Visible features help narrow the possibilities.</h2>
        <p className="large-copy">Leaves, flowers, fruit, stems and the overall shape of a plant can provide useful visual clues. The quality and angle of the photograph influence how much can be inferred.</p>
        <p className="body-copy">Similar-looking species can be difficult to distinguish from a single image. A suggested identification should be treated as a candidate, not as botanical proof.</p>
      </div></Reveal>
      <Image className="editorial-image" src="/images/hero-plant-inspection.webp" alt="A close-up view of a plant leaf" width={1536} height={1024} sizes="(min-width: 760px) 560px, 100vw" style={{ objectPosition: "50% 50%" }} />
    </div></section>
    <section className="section section-muted"><div className="container">
      <SectionHead eyebrow="WHAT AFFECTS IDENTIFICATION" title="More context can make an image easier to interpret." />
      <FeatureGrid>
        <FeatureCard icon="01" title="Plant part" copy="A leaf, flower, fruit or whole-plant view may reveal different features." />
        <FeatureCard icon="02" title="Image quality" copy="Focus, lighting, distance and obstruction can affect visible detail." />
        <FeatureCard icon="03" title="Regional context" copy="Geography and growing context may help distinguish similar candidates." />
      </FeatureGrid>
    </div></section>
    <Cta locale={locale} title="Understand the full image workflow." copy="See how Fasal Dost handles a submitted plant photograph." />
  </>);
}
