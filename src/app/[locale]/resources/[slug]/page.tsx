import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/sections/PageHero";
import { JsonLd } from "@/components/ui/JsonLd";
import { Section } from "@/components/ui/Section";
import { PUBLISHED_LOCALES } from "@/lib/locales";
import { pageMetadata } from "@/lib/metadata";
import { RESOURCES, loaders } from "@/lib/resources";
import { SITE_NAME } from "@/lib/site";
import { absoluteUrl } from "@/lib/url";

type P = { params: Promise<{ locale: string; slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => PUBLISHED_LOCALES.flatMap((l) => RESOURCES.map((r) => ({ locale: l.code, slug: r.slug })));

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { locale, slug } = await params;
  const r = RESOURCES.find((x) => x.slug === slug);
  if (!r) return {};
  return { ...pageMetadata(locale, "resources", { title: r.title, description: r.description, path: `/resources/${slug}` }), openGraph: { type: "article", title: r.title, description: r.description, publishedTime: r.date } };
}

export default async function Page({ params }: P) {
  const { locale, slug } = await params;
  const r = RESOURCES.find((x) => x.slug === slug);
  const load = loaders[slug];
  if (!r || !load) notFound();
  const { default: Body } = await load();
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Article", headline: r.title, description: r.description, datePublished: r.date, mainEntityOfPage: absoluteUrl(locale, `/resources/${slug}`), publisher: { "@type": "Organization", name: SITE_NAME } }} />
      <PageHero eyebrow="Resources" title={r.title} lead={r.description} />
      <Section><article className="prose-fd"><Body /></article></Section>
    </>
  );
}
