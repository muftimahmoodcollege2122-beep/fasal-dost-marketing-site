import type { Metadata } from "next";
import { Cta } from "@/components/sections/Cta";
import { Notice } from "@/components/sections/Notice";
import { PageHero } from "@/components/sections/PageHero";
import { Section } from "@/components/ui/Section";
import { pageMetadata } from "@/lib/metadata";

type P = { params: Promise<{ locale: string }> };
export async function generateMetadata({ params }: P): Promise<Metadata> { return pageMetadata((await params).locale, "how-it-works"); }

export default async function Page({ params }: P) {
  const { locale } = await params;
  return (
    <>
      <PageHero eyebrow="How it works" title="From photo to guidance." lead="A simple flow, with honest limits." />
      <Section>
        <div className="prose-fd">
<ol><li><strong>Capture.</strong> Take a clear photo of the leaf or plant in natural light.</li><li><strong>Analyse.</strong> An AI system analyses the image to suggest an identification.</li><li><strong>Review.</strong> You receive the suggestion with guidance in your language.</li><li><strong>Decide.</strong> Compare the result with what you see, and ask a local expert for serious or uncertain cases.</li></ol><h2>Get better results</h2><p>Read our guide to taking a useful plant photo in Resources.</p>
        </div>
      </Section>
      <Cta locale={locale} />
    </>
  );
}
