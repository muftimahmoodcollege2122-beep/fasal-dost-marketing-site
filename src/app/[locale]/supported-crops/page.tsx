import type { Metadata } from "next";
import Image from "next/image";
import { ScanSearch, Sprout, History, Eye, Layers, MapPin, Search, FlaskConical, ListChecks, ShieldCheck, Languages as LangIcon, Handshake } from "lucide-react";
import { Cta, ButtonLink, Eyebrow, FeatureCard, FeatureGrid, PageHero, SectionHead, Steps, TextLink, LegalDraft } from "@/components/Ui";
import { Reveal } from "@/components/Reveal";
import { pageMetadata } from "@/lib/metadata";
import { localePath } from "@/lib/url";
type P = { params: Promise<{ locale: string }> };
export async function generateMetadata({ params }: P): Promise<Metadata> { return pageMetadata((await params).locale, "supported-crops"); }
import { CropExplorer } from "@/components/CropExplorer";
export default async function Page({ params }: P) {
  const { locale } = await params;
  return (<>
    <PageHero locale={locale} eyebrow="SUPPORTED CROPS" crumb="Supported crops" title="Explore the crops in the initial picker." copy="Fasal Dost’s initial crop picker contains the following options. The presence of a crop in the picker does not mean every variety or disease has equal diagnostic validation." />
    <section className="section"><div className="container">
      <CropExplorer />
      <p className="form-note" style={{ marginTop: 20 }}>“Other” allows users to indicate a plant outside the quick picker. Identification availability and reliability depend on the image and the validated model coverage.</p>
    </div></section>
    <Cta locale={locale} title="Have a question about crop coverage?" copy="Contact the Fasal Dost team for product information." href="/contact" label="Contact us" />
  </>);
}
