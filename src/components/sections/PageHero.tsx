import type { ReactNode } from "react";
import { Container, Eyebrow } from "@/components/ui/Section";

export function PageHero({ eyebrow, title, lead, children }: { eyebrow?: string; title: string; lead?: string; children?: ReactNode }) {
  return (
    <div className="border-b border-line bg-paper pb-14 pt-16 sm:pb-20 sm:pt-24">
      <Container>
        {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
        <h1 className="max-w-3xl text-4xl font-bold leading-[1.08] tracking-tight text-ink sm:text-6xl">{title}</h1>
        {lead && <p className="mt-6 max-w-2xl text-lg leading-8 text-body sm:text-xl">{lead}</p>}
        {children && <div className="mt-8">{children}</div>}
      </Container>
    </div>
  );
}
