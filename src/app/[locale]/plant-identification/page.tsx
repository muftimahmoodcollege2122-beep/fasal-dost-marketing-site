import type { Metadata } from "next";
import { Cta } from "@/components/sections/Cta";
import { Notice } from "@/components/sections/Notice";
import { PageHero } from "@/components/sections/PageHero";
import { Section } from "@/components/ui/Section";
import { pageMetadata } from "@/lib/metadata";

type P = { params: Promise<{ locale: string }> };
export async function generateMetadata({ params }: P): Promise<Metadata> { return pageMetadata((await params).locale, "plant-identification"); }

export default async function Page({ params }: P) {
  const { locale } = await params;
  return (
    <>
      <PageHero eyebrow="Plant identification" title="Identify a plant from a photo." lead="Learn what a plant is, starting from an image." />
      <Section>
        <div className="prose-fd">
<p>Take a photo and Fasal Dost suggests what the plant may be. A clear, well-lit photo of a leaf, flower or whole plant gives the best chance of a useful result.</p><h2>Limits</h2><p>Many plants look alike, and a photo does not show everything. Treat the result as a suggestion and confirm important identifications with a local expert.</p>
        </div>
      </Section>
      <Cta locale={locale} />
    </>
  );
}
