import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Cta, Eyebrow, LegalDraft, PageHero, TextLink } from "@/components/Ui";
import { JsonLd } from "@/components/JsonLd";
import { ReadingProgress } from "@/components/ReadingProgress";
import { PUBLISHED_LOCALES } from "@/lib/locales";
import { pageMetadata } from "@/lib/metadata";
import { RESOURCES, loaders, slugify } from "@/lib/resources";
import { SITE_NAME } from "@/lib/site";
import { absoluteUrl, localePath } from "@/lib/url";

type P = { params: Promise<{ locale: string; slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => PUBLISHED_LOCALES.flatMap((l) => RESOURCES.map((r) => ({ locale: l.code, slug: r.slug })));

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { locale, slug } = await params;
  const r = RESOURCES.find((x) => x.slug === slug);
  if (!r) return {};
  return pageMetadata(locale, "resources", { title: r.title, description: r.description, path: `/resources/${slug}`, indexable: r.status === "reviewed" });
}

export default async function Page({ params }: P) {
  const { locale, slug } = await params;
  const r = RESOURCES.find((x) => x.slug === slug);
  const load = loaders[slug];
  if (!r || !load) notFound();
  const { default: Body } = await load();
  const related = RESOURCES.filter((x) => x.slug !== slug);
  return (<>
    <ReadingProgress />
    {r.status === "reviewed" && <JsonLd data={{ "@context": "https://schema.org", "@type": "Article", headline: r.title, description: r.description, mainEntityOfPage: absoluteUrl(locale, `/resources/${slug}`), publisher: { "@type": "Organization", name: SITE_NAME } }} />}
    <PageHero locale={locale} eyebrow={`RESOURCES / ${r.tag.toUpperCase()}`} crumb={r.title} trail={[{ name: "Resources", path: "/resources" }]} title={r.title} copy={r.description} />
    <section className="section"><div className="container article-layout">
      <aside className="toc-wrap"><nav className="toc" aria-label="On this page"><Eyebrow>ON THIS PAGE</Eyebrow><div style={{ height: 8 }} />{r.sections.map((s) => <a key={s} href={`#${slugify(s)}`}>{s}</a>)}</nav></aside>
      <article className="prose" style={{ maxWidth: 720 }}>
        <div className="eyebrow" style={{ marginBottom: 24 }}>{r.tag.toUpperCase()} · {r.minutes} MIN READ</div>
        {r.status === "draft" && <LegalDraft>Editorial draft: this article requires subject-matter review and approved sources before publication.</LegalDraft>}
        <Body />
        <TextLink href={localePath(locale, "/resources")}>← Back to resources</TextLink>
      </article>
    </div></section>
    <section className="section section-muted"><div className="container">
      <Eyebrow>KEEP READING</Eyebrow>
      <ul style={{ listStyle: "none", padding: 0, margin: "16px 0 0", borderTop: "1px solid var(--color-line)" }}>
        {related.map((x) => <li key={x.slug} style={{ borderBottom: "1px solid var(--color-line)" }}><Link href={localePath(locale, `/resources/${x.slug}`)} style={{ display: "block", padding: "20px 0", fontWeight: 650 }}>{x.title}</Link></li>)}
      </ul>
    </div></section>
    <Cta locale={locale} title="Have a question?" copy="Send the team a message through the contact page." href="/contact" label="Contact us" />
  </>);
}
