import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/sections/PageHero";
import { Section } from "@/components/ui/Section";
import { pageMetadata } from "@/lib/metadata";
import { RESOURCES } from "@/lib/resources";
import { localePath } from "@/lib/url";

type P = { params: Promise<{ locale: string }> };
export async function generateMetadata({ params }: P): Promise<Metadata> { return pageMetadata((await params).locale, "resources"); }

export default async function Page({ params }: P) {
  const { locale } = await params;
  return (
    <>
      <PageHero eyebrow="Resources" title="Guides and notes" lead="Practical, honest guidance from the Fasal Dost team." />
      <Section>
        <ul className="divide-y divide-line border-y border-line">
          {RESOURCES.map((r) => (
            <li key={r.slug}><Link href={localePath(locale, `/resources/${r.slug}`)} className="group block py-8">
              <time dateTime={r.date} className="text-sm text-muted">{r.date} · {r.readingMinutes} min read</time>
              <h2 className="mt-2 text-2xl font-semibold text-ink group-hover:underline">{r.title}</h2>
              <p className="mt-2 max-w-2xl text-body">{r.description}</p>
            </Link></li>
          ))}
        </ul>
      </Section>
    </>
  );
}
