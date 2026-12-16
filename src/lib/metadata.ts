import type { Metadata } from "next";
import { ROUTES, SITE_NAME } from "./site";
import { absoluteUrl, alternates } from "./url";

export function pageMetadata(locale: string, key: string, override?: { title?: string; description?: string; path?: string; indexable?: boolean }): Metadata {
  const r = ROUTES.find((x) => x.key === key);
  const path = override?.path ?? r?.path ?? "";
  const title = override?.title ?? r?.title ?? r?.label;
  const description = override?.description ?? r?.description;
  const indexable = override?.indexable ?? r?.indexable ?? true;
  const fullTitle = `${title} | ${SITE_NAME}`;
  return {
    title,
    description,
    alternates: alternates(locale, path),
    robots: indexable ? undefined : { index: false, follow: false },
    openGraph: { title: fullTitle, description, url: absoluteUrl(locale, path), locale: locale.replace("-", "_"), type: "website" },
    twitter: { title: fullTitle, description },
  };
}
