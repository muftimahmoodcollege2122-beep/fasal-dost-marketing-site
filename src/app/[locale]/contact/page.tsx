import type { Metadata } from "next";
import { ContactForm } from "@/components/sections/ContactForm";
import { PageHero } from "@/components/sections/PageHero";
import { Section } from "@/components/ui/Section";
import { pageMetadata } from "@/lib/metadata";

type P = { params: Promise<{ locale: string }> };
export async function generateMetadata({ params }: P): Promise<Metadata> { return pageMetadata((await params).locale, "contact"); }

export default function Page() {
  return (
    <>
      <PageHero eyebrow="Contact" title="Get in touch" lead="Send a message and the team will reply by email." />
      <Section><div className="max-w-xl"><ContactForm /><p className="mt-6 text-sm text-muted">We use your details only to reply. See the Privacy Policy.</p></div></Section>
    </>
  );
}
