import type { Metadata } from "next";
import { Cta } from "@/components/sections/Cta";
import { Notice } from "@/components/sections/Notice";
import { PageHero } from "@/components/sections/PageHero";
import { Section } from "@/components/ui/Section";
import { pageMetadata } from "@/lib/metadata";

type P = { params: Promise<{ locale: string }> };
export async function generateMetadata({ params }: P): Promise<Metadata> { return pageMetadata((await params).locale, "privacy"); }

export default async function Page({ params }: P) {
  const { locale } = await params;
  return (
    <>
      <PageHero eyebrow="Legal" title="Privacy Policy" lead="How this website handles your information." />
      <Section>
        <div className="prose-fd">
<p><em>Last updated: 16 December 2026.</em></p><h2>What we collect</h2><p>This website collects only what you send through the contact form: your name, email address, subject and message. We use it to reply to you.</p><h2>Who processes it</h2><p>Messages are delivered by our email provider, Resend. Spam protection is provided by Cloudflare Turnstile. The site is hosted on Vercel and DNS is managed by Cloudflare; these providers may process technical data such as IP addresses to operate the service.</p><h2>Cookies and analytics</h2><p>This website does not use advertising or analytics cookies. If that changes, this policy and any required consent will be updated first.</p><h2>Your requests</h2><p>To ask about, correct or delete information you sent us, use the contact page. Details of the responsible legal entity and applicable-law review are pending owner confirmation.</p>
        </div>
      </Section>
      <Cta locale={locale} />
    </>
  );
}
