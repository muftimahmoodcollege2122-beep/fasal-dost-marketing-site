export type LocaleCode = "en" | "zh-CN" | "hi-IN" | "es" | "pt-BR" | "ar" | "fr" | "bn" | "id" | "ur" | "ru" | "de";

export interface LocaleConfig {
  code: LocaleCode;
  name: string;
  native: string;
  dir: "ltr" | "rtl";
  /** Only reviewed, complete translations may be published. */
  published: boolean;
}

export const LOCALES: LocaleConfig[] = [
  { code: "en", name: "English", native: "English", dir: "ltr", published: true },
  { code: "zh-CN", name: "Mandarin Chinese", native: "中文（普通话）", dir: "ltr", published: false },
  { code: "hi-IN", name: "Hindi", native: "हिन्दी", dir: "ltr", published: false },
  { code: "es", name: "Spanish", native: "Español", dir: "ltr", published: false },
  { code: "pt-BR", name: "Portuguese (Brazil)", native: "Português (Brasil)", dir: "ltr", published: false },
  { code: "ar", name: "Arabic", native: "العربية", dir: "rtl", published: false },
  { code: "fr", name: "French", native: "Français", dir: "ltr", published: false },
  { code: "bn", name: "Bengali", native: "বাংলা", dir: "ltr", published: false },
  { code: "id", name: "Indonesian", native: "Bahasa Indonesia", dir: "ltr", published: false },
  { code: "ur", name: "Urdu", native: "اردو", dir: "rtl", published: false },
  { code: "ru", name: "Russian", native: "Русский", dir: "ltr", published: false },
  { code: "de", name: "German", native: "Deutsch", dir: "ltr", published: false },
];

export const DEFAULT_LOCALE: LocaleCode = "en";
export const PUBLISHED_LOCALES = LOCALES.filter((l) => l.published);

export function getLocale(code: string): LocaleConfig | undefined {
  return LOCALES.find((l) => l.code === code);
}
export function getPublishedLocale(code: string): LocaleConfig | undefined {
  return PUBLISHED_LOCALES.find((l) => l.code === code);
}
