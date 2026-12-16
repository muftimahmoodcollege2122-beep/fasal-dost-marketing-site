import type { Metadata } from "next";
import { FileText, Notebook, ScanSearch } from "lucide-react";
import { Cta, PageHero, TextLink } from "@/components/Ui";
import { Reveal } from "@/components/Reveal";
import { pageMetadata } from "@/lib/metadata";
import { RESOURCES } from "@/lib/resources";
import { localePath } from "@/lib/url";
type P = { params: Promise<{ locale: string }> };
export async function generateMetadata({ params }: P): Promise<Metadata> { return pageMetadata((await params).locale, "resources"); }
const ART = [ScanSearch, Notebook, FileText];

export default async function Page({ params }: P) {
  const { locale } = await params;
  return (<>
    <PageHero locale={locale} eyebrow="RESOURCES" crumb="Resources" title="Useful knowledge for people who grow." copy="A growing library of practical, carefully reviewed information about plant images, identification and understanding plant-health observations." />
    <section className="section"><div className="container">
      <Reveal><div className="article-grid">
        {RESOURCES.map((r, i) => { const Art = ART[i % ART.length]!; return (
          <article className="article-card" key={r.slug}>
            <div className="article-art" aria-hidden><Art /></div>
            <div className="article-info"><small>{r.tag}{r.status === "draft" ? " · Editorial draft" : ""}</small><h3>{r.title}</h3><p>{r.description}</p><TextLink href={localePath(locale, `/resources/${r.slug}`)}>Read article</TextLink></div>
          </article>); })}
      </div></Reveal>
      <p className="form-note" style={{ marginTop: 22 }}>Articles marked as editorial drafts require subject-matter review, fact checking and source validation before they are treated as final.</p>
    </div></section>
    <Cta locale={locale} title="Need help with the product?" copy="Send the team a question through the contact page." href="/contact" label="Contact Fasal Dost" />
  </>);
}
