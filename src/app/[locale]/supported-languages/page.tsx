import type { Metadata } from "next";
import { Cta } from "@/components/sections/Cta";
import { PageHero } from "@/components/sections/PageHero";
import { Section } from "@/components/ui/Section";
import { LOCALES } from "@/lib/locales";
import { pageMetadata } from "@/lib/metadata";

type P = { params: Promise<{ locale: string }> };
export async function generateMetadata({ params }: P): Promise<Metadata> { return pageMetadata((await params).locale, "supported-languages"); }

export default async function Page({ params }: P) {
  const { locale } = await params;
  return (
    <>
      <PageHero eyebrow="Languages" title="Supported languages" lead="Fasal Dost supports these languages, including right-to-left scripts." />
      <Section>
        <ul className="grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {LOCALES.map((l) => (
            <li key={l.code} className="bg-paper p-5"><p lang={l.code} dir={l.dir} className="text-xl font-semibold text-ink">{l.native}</p><p className="mt-1 text-sm text-muted">{l.name}{l.dir === "rtl" ? " · right-to-left" : ""}</p></li>
          ))}
        </ul>
        <p className="mt-8 max-w-2xl text-sm leading-6 text-muted">This list covers the product. Website pages are published in a language only after a reviewed, complete translation; English is currently the complete website language.</p>
      </Section>
      <Cta locale={locale} />
    </>
  );
}
