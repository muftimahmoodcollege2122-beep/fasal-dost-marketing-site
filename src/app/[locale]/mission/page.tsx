import type { Metadata } from "next";
import { Cta } from "@/components/sections/Cta";
import { Notice } from "@/components/sections/Notice";
import { PageHero } from "@/components/sections/PageHero";
import { Section } from "@/components/ui/Section";
import { pageMetadata } from "@/lib/metadata";

type P = { params: Promise<{ locale: string }> };
export async function generateMetadata({ params }: P): Promise<Metadata> { return pageMetadata((await params).locale, "mission"); }

export default async function Page({ params }: P) {
  const { locale } = await params;
  return (
    <>
      <PageHero eyebrow="Our mission" title="Practical plant knowledge, in your language." lead="Everyone who grows food deserves clear, honest, accessible help." />
      <Section>
        <div className="prose-fd">
<p>Our mission is to make plant identification and early awareness of plant problems easier to reach for growers, in the language they use every day.</p><h2>What guides us</h2><ul><li><strong>Clarity.</strong> Plain language over jargon.</li><li><strong>Honesty.</strong> We state limits clearly and make no unsupported claims.</li><li><strong>Access.</strong> Support for many languages, including right-to-left languages.</li><li><strong>Respect for expertise.</strong> Fasal Dost complements, and does not replace, local agricultural advisors.</li></ul>
        </div>
      </Section>
      <Cta locale={locale} />
    </>
  );
}
