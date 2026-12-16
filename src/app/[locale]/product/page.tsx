import type { Metadata } from "next";
import { Cta } from "@/components/sections/Cta";
import { Notice } from "@/components/sections/Notice";
import { PageHero } from "@/components/sections/PageHero";
import { Section } from "@/components/ui/Section";
import { pageMetadata } from "@/lib/metadata";

type P = { params: Promise<{ locale: string }> };
export async function generateMetadata({ params }: P): Promise<Metadata> { return pageMetadata((await params).locale, "product"); }

export default async function Page({ params }: P) {
  const { locale } = await params;
  return (
    <>
      <PageHero eyebrow="Product" title="Product overview" lead="What Fasal Dost does today." />
      <Section>
        <div className="prose-fd">
<h2>Plant identification</h2><p>Identify a plant from a photo.</p><h2>Plant disease identification</h2><p>Get a possible identification of a plant problem from a photo, with guidance.</p><h2>Multilingual guidance</h2><p>Guidance is available in the languages listed on the Languages page.</p><h2>What it is not</h2><p>Fasal Dost is not a replacement for an agricultural expert, and results are not guaranteed to be correct.</p>
        </div>
      </Section>
      <Cta locale={locale} />
    </>
  );
}
