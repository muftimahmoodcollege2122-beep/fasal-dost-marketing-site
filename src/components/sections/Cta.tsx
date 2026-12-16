import { ButtonLink } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { localePath } from "@/lib/url";

export function Cta({ locale, title = "Questions about Fasal Dost?", body = "Send us a message and the team will get back to you." }: { locale: string; title?: string; body?: string }) {
  return (
    <Section tone="ink">
      <div className="max-w-2xl">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">{title}</h2>
        <p className="mt-4 text-lg text-line-strong">{body}</p>
        <ButtonLink href={localePath(locale, "/contact")} className="mt-8 !bg-paper !text-ink hover:!bg-line">Contact us</ButtonLink>
      </div>
    </Section>
  );
}
