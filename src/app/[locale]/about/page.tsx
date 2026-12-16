import type { Metadata } from "next";
import { Cta } from "@/components/sections/Cta";
import { Notice } from "@/components/sections/Notice";
import { PageHero } from "@/components/sections/PageHero";
import { Section } from "@/components/ui/Section";
import { pageMetadata } from "@/lib/metadata";

type P = { params: Promise<{ locale: string }> };
export async function generateMetadata({ params }: P): Promise<Metadata> { return pageMetadata((await params).locale, "about"); }

export default async function Page({ params }: P) {
  const { locale } = await params;
  return (
    <>
      <PageHero eyebrow="About" title="About Fasal Dost" lead="Fasal Dost is a tool for identifying plants and possible plant diseases from a photo." />
      <Section>
        <div className="prose-fd">
<p>Fasal Dost (فصل دوست, “friend of the crop”) helps growers understand what they are looking at in the field. You take a photo; the product suggests an identification and offers guidance in your language.</p><h2>What we focus on</h2><p>The product currently covers two things: plant identification and plant disease identification. We describe only what the product does today.</p><h2>How we talk about AI</h2><p>AI can be wrong. We explain limits plainly and never promise a guaranteed diagnosis or a guaranteed result.</p>
        </div>
      </Section>
      <Cta locale={locale} />
    </>
  );
}
