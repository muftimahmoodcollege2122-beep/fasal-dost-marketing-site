import type { Metadata } from "next";
import { Cta } from "@/components/sections/Cta";
import { Notice } from "@/components/sections/Notice";
import { PageHero } from "@/components/sections/PageHero";
import { Section } from "@/components/ui/Section";
import { pageMetadata } from "@/lib/metadata";

type P = { params: Promise<{ locale: string }> };
export async function generateMetadata({ params }: P): Promise<Metadata> { return pageMetadata((await params).locale, "supported-crops"); }

export default async function Page({ params }: P) {
  const { locale } = await params;
  return (
    <>
      <PageHero eyebrow="Supported crops" title="Supported crops" lead="The list of supported crops." />
      <Section>
        <div className="prose-fd">
<p>The official list of supported crops is being finalised and will be published here once confirmed. We do not list crops that are not verified.</p>
        </div>
      </Section>
      <Cta locale={locale} />
    </>
  );
}
