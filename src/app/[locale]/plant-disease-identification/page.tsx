import type { Metadata } from "next";
import { Cta } from "@/components/sections/Cta";
import { Notice } from "@/components/sections/Notice";
import { PageHero } from "@/components/sections/PageHero";
import { Section } from "@/components/ui/Section";
import { pageMetadata } from "@/lib/metadata";

type P = { params: Promise<{ locale: string }> };
export async function generateMetadata({ params }: P): Promise<Metadata> { return pageMetadata((await params).locale, "plant-disease-identification"); }

export default async function Page({ params }: P) {
  const { locale } = await params;
  return (
    <>
      <PageHero eyebrow="Plant disease identification" title="Understand what may be affecting a plant." lead="A possible identification, with honest limits." />
      <Section>
        <div className="prose-fd">
<p>Photograph the affected leaf or plant. Fasal Dost analyses the image and suggests what may be affecting the plant, with guidance.</p><h2>Important</h2><p>Different problems, such as disease, pests, nutrient shortage and water stress, can look similar. Results are not a guaranteed diagnosis, and guidance is not a guaranteed treatment outcome. For spreading problems, valuable crops or before applying chemicals, ask a local agricultural expert.</p>
        </div>
      </Section>
      <Cta locale={locale} />
    </>
  );
}
