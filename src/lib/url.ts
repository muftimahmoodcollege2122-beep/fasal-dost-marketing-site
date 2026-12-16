import { PUBLISHED_LOCALES } from "./locales";
import { SITE_URL } from "./site";

export const localePath = (locale: string, path = "") => `/${locale}${path}`;
export const absoluteUrl = (locale: string, path = "") => `${SITE_URL}${localePath(locale, path)}`;

export function alternates(locale: string, path = "") {
  return {
    canonical: absoluteUrl(locale, path),
    languages: Object.fromEntries(PUBLISHED_LOCALES.map((l) => [l.code, absoluteUrl(l.code, path)])),
  };
}
