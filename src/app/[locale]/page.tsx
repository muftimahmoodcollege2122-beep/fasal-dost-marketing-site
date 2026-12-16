import type { Metadata } from "next";
import { ArrowRight, Camera, ScanSearch, Languages } from "lucide-react";
import { Cta } from "@/components/sections/Cta";
import { ButtonLink } from "@/components/ui/Button";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";
import { Container, Eyebrow, Section } from "@/components/ui/Section";
import { pageMetadata } from "@/lib/metadata";
import { localePath } from "@/lib/url";

type P = { params: Promise<{ locale: string }> };
export async function generateMetadata({ params }: P): Promise<Metadata> { return pageMetadata((await params).locale, "home"); }

const steps = [
  { icon: Camera, title: "Take a photo", body: "Photograph a leaf or plant in natural light." },
  { icon: ScanSearch, title: "Get an identification", body: "Fasal Dost analyses the image and suggests what the plant is, or what may be affecting it." },
  { icon: Languages, title: "Read the guidance", body: "Guidance is provided in your language, with clear notes on its limits." },
];

export default async function Home({ params }: P) {
  const { locale } = await params;
  return (
    <>
      <div className="bg-paper pb-16 pt-16 sm:pb-24 sm:pt-28">
        <Container className="grid items-center gap-12 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <Eyebrow>Plant and plant disease identification</Eyebrow>
            <Reveal>
              <h1 className="text-5xl font-bold leading-[1.03] tracking-tight text-ink sm:text-7xl">Know your crop. From a single photo.</h1>
            </Reveal>
            <Reveal delay={0.1}><p className="mt-6 max-w-xl text-lg leading-8 text-body sm:text-xl">Fasal Dost helps growers identify plants and possible plant diseases, with clear guidance in their own language and honest notes on what an AI can and cannot tell you.</p></Reveal>
            <Reveal delay={0.2}>
              <div className="mt-9 flex flex-wrap gap-3">
                <ButtonLink href={localePath(locale, "/how-it-works")}>See how it works <ArrowRight aria-hidden className="size-4 rtl:rotate-180" /></ButtonLink>
                <ButtonLink href={localePath(locale, "/product")} variant="secondary">Product overview</ButtonLink>
              </div>
            </Reveal>
          </div>
          <Photo alt="A grower inspecting a crop leaf in the field" width={1200} height={1400} priority sizes="(min-width: 1024px) 45vw, 100vw" />
        </Container>
      </div>

      <Section tone="surface">
        <Eyebrow>How it works</Eyebrow>
        <h2 className="max-w-2xl text-3xl font-bold tracking-tight text-ink sm:text-4xl">Three simple steps.</h2>
        <ol className="mt-12 grid gap-10 md:grid-cols-3">
          {steps.map(({ icon: Icon, title, body }, i) => (
            <Reveal key={title} delay={i * 0.08}>
              <li className="list-none"><Icon aria-hidden className="size-7 text-leaf" /><h3 className="mt-5 text-xl font-semibold text-ink">{title}</h3><p className="mt-2 leading-7 text-body">{body}</p></li>
            </Reveal>
          ))}
        </ol>
      </Section>

      <Section>
        <div className="grid gap-12 md:grid-cols-2">
          <div><Eyebrow>Plant identification</Eyebrow><h2 className="text-3xl font-bold tracking-tight text-ink">Find out what you are growing.</h2><p className="mt-4 leading-7 text-body">Identify a plant from a photo and learn more about it.</p><ButtonLink href={localePath(locale, "/plant-identification")} variant="secondary" className="mt-6">Learn more</ButtonLink></div>
          <div><Eyebrow>Plant disease identification</Eyebrow><h2 className="text-3xl font-bold tracking-tight text-ink">Understand what may be wrong.</h2><p className="mt-4 leading-7 text-body">Get a possible identification of a plant problem, with guidance and clear limits.</p><ButtonLink href={localePath(locale, "/plant-disease-identification")} variant="secondary" className="mt-6">Learn more</ButtonLink></div>
        </div>
      </Section>

      <Section tone="surface">
        <div className="max-w-2xl"><Eyebrow>Honest by design</Eyebrow><h2 className="text-3xl font-bold tracking-tight text-ink">A starting point, not a verdict.</h2><p className="mt-4 text-lg leading-8 text-body">AI results can be wrong. Fasal Dost does not guarantee a diagnosis or a treatment outcome. For serious or spreading problems, ask a local agricultural expert.</p><ButtonLink href={localePath(locale, "/resources/what-ai-can-and-cannot-tell-you")} variant="secondary" className="mt-6">Read about the limits</ButtonLink></div>
      </Section>
      <Cta locale={locale} />
    </>
  );
}
