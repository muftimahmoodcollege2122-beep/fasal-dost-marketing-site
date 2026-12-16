import "@/styles/globals.css";
import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { JsonLd } from "@/components/JsonLd";
import { PUBLISHED_LOCALES, getPublishedLocale } from "@/lib/locales";
import { SITE_NAME, SITE_URL } from "@/lib/site";

export const dynamicParams = false;
export const generateStaticParams = () => PUBLISHED_LOCALES.map((l) => ({ locale: l.code }));

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: `${SITE_NAME} — Understand your plants`, template: `%s | ${SITE_NAME}` },
  applicationName: SITE_NAME,
  openGraph: { siteName: SITE_NAME, type: "website" },
  twitter: { card: "summary_large_image" },
};
export const viewport: Viewport = { themeColor: "#ffffff", width: "device-width", initialScale: 1 };

export default async function RootLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const cfg = getPublishedLocale(locale);
  if (!cfg) notFound();
  return (
    <html lang={cfg.code} dir={cfg.dir}>
      <body>
        <a className="skip-link" href="#main">Skip to content</a>
        <JsonLd data={{ "@context": "https://schema.org", "@type": "Organization", name: SITE_NAME, url: SITE_URL }} />
        <Header locale={cfg.code} />
        <main id="main" tabIndex={-1}>{children}</main>
        <Footer locale={cfg.code} />
      </body>
    </html>
  );
}
