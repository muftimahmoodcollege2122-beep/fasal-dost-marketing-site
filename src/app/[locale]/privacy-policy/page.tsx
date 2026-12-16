import type { Metadata } from "next";
import Image from "next/image";
import { ScanSearch, Sprout, History, Eye, Layers, MapPin, Search, FlaskConical, ListChecks, ShieldCheck, Languages as LangIcon, Handshake } from "lucide-react";
import { Cta, ButtonLink, Eyebrow, FeatureCard, FeatureGrid, PageHero, SectionHead, Steps, TextLink, LegalDraft } from "@/components/Ui";
import { Reveal } from "@/components/Reveal";
import { pageMetadata } from "@/lib/metadata";
import { localePath } from "@/lib/url";
type P = { params: Promise<{ locale: string }> };
export async function generateMetadata({ params }: P): Promise<Metadata> { return pageMetadata((await params).locale, "privacy-policy"); }
export default async function Page({ params }: P) {
  const { locale } = await params;
  return (<>
    <PageHero locale={locale} eyebrow="PRIVACY POLICY" crumb="Privacy Policy" title="Your information deserves clear explanations." copy="This page is a legal-content layout template, not an approved privacy policy." />
    <section className="section"><div className="container content-wrap prose">
      <LegalDraft><strong>NOT FOR PUBLICATION.</strong> Replace this placeholder with a jurisdiction-reviewed privacy notice based on the actual website and product data practices. Do not publish this text as a legal policy.</LegalDraft>
      <h2>Who is responsible for the website?</h2><p>Insert the legal entity name, address and privacy contact details after they are confirmed.</p>
      <h2>What information is collected?</h2><p>Document actual website analytics, contact-form fields, server logs, cookies and any other data collection. Do not describe the mobile application’s image or location processing here unless the relevant product relationship and data-controller roles are clearly explained.</p>
      <h2>Why is information used?</h2><p>Specify each purpose and its applicable legal basis. Explain contact handling, security and measurement separately.</p>
      <h2>Service providers and transfers</h2><p>List actual hosting, email, analytics, CDN and security providers, together with any international transfer arrangements required by applicable law.</p>
      <h2>Retention and user rights</h2><p>State real retention periods and how users can exercise applicable rights.</p>
      <h2>Contact</h2><p>Add a verified privacy contact channel before publication.</p>
    </div></section>
  </>);
}
