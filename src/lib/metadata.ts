import type { Metadata } from "next";
import { ROUTES, SITE_NAME } from "./site";
import { alternates, absoluteUrl } from "./url";

export function pageMetadata(locale: string, key: string, override?: { title?: string; description?: string; path?: string }): Metadata {
  const r = ROUTES.find((x) => x.key === key);
  const path = override?.path ?? r?.path ?? "";
  const title = override?.title ?? (key === "home" ? undefined : r?.label);
  const description = override?.description ?? r?.description;
  const fullTitle = title ? `${title} | ${SITE_NAME}` : `${SITE_NAME} — plant and plant disease identification`;
  return {
    title: title ?? { absolute: fullTitle },
    description,
    alternates: alternates(locale, path),
    openGraph: { title: fullTitle, description, url: absoluteUrl(locale, path), locale: locale.replace("-", "_"), type: "website" },
    twitter: { title: fullTitle, description },
  };
}
