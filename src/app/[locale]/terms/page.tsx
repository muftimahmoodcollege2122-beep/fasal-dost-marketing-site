import type { Metadata } from "next";
import { Cta } from "@/components/sections/Cta";
import { Notice } from "@/components/sections/Notice";
import { PageHero } from "@/components/sections/PageHero";
import { Section } from "@/components/ui/Section";
import { pageMetadata } from "@/lib/metadata";

type P = { params: Promise<{ locale: string }> };
export async function generateMetadata({ params }: P): Promise<Metadata> { return pageMetadata((await params).locale, "terms"); }

export default async function Page({ params }: P) {
  const { locale } = await params;
  return (
    <>
      <PageHero eyebrow="Legal" title="Terms of Service" lead="Terms for using this website." />
      <Section>
        <div className="prose-fd">
<p><em>Last updated: 16 December 2026.</em></p><h2>Use of this website</h2><p>This website provides information about Fasal Dost. You may browse it and contact us through the contact form. Do not misuse the site or attempt to disrupt it.</p><h2>No guarantee</h2><p>Information here is general. Fasal Dost results are AI-generated guidance and are not guaranteed to be accurate, a guaranteed diagnosis or a guaranteed treatment outcome. Consult a qualified agricultural expert for important decisions.</p><h2>Changes</h2><p>We may update these terms. Governing law and legal entity details are pending owner confirmation.</p>
        </div>
      </Section>
      <Cta locale={locale} />
    </>
  );
}
