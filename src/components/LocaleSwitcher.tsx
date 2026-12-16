"use client";
import { Globe } from "lucide-react";
import { useRouter, usePathname } from "next/navigation";
import { useRef, useState } from "react";
import { LOCALES, getPublishedLocale } from "@/lib/locales";

const SHORT: Record<string, string> = { en: "EN", "zh-CN": "中文", "hi-IN": "हिन्दी", es: "ES", "pt-BR": "PT", ar: "عربي", fr: "FR", bn: "বাংলা", id: "ID", ur: "اردو", ru: "RU", de: "DE" };

export function LocaleSwitcher({ locale }: { locale: string }) {
  const router = useRouter();
  const pathname = usePathname();
  const [note, setNote] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  function onChange(code: string) {
    if (getPublishedLocale(code)) { router.push(pathname.replace(/^\/[^/]+/, `/${code}`)); return; }
    setNote("This language is planned. It will be published after its translation has been reviewed.");
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setNote(""), 3600);
  }

  return (
    <div className="locale-wrap">
      <Globe aria-hidden size={16} />
      <select aria-label="Language" value={locale} onChange={(e) => onChange(e.target.value)}>
        {LOCALES.map((l) => <option key={l.code} value={l.code} lang={l.code}>{SHORT[l.code]}</option>)}
      </select>
      <div role="status" aria-live="polite" style={{ position: "fixed", bottom: 20, left: "50%", transform: "translateX(-50%)", maxWidth: "min(90vw, 520px)", zIndex: 100, pointerEvents: "none" }}>
        {note && <p style={{ background: "#111", color: "#fff", padding: "12px 18px", borderRadius: 999, fontSize: 12, textAlign: "center", margin: 0 }}>{note}</p>}
      </div>
    </div>
  );
}
