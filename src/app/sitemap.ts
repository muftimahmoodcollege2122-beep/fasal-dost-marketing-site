import type { MetadataRoute } from "next";
import { PUBLISHED_LOCALES } from "@/lib/locales";
import { RESOURCES } from "@/lib/resources";
import { ROUTES } from "@/lib/site";
import { absoluteUrl, alternates } from "@/lib/url";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [...ROUTES.map((r) => r.path), ...RESOURCES.map((r) => `/resources/${r.slug}`)];
  return PUBLISHED_LOCALES.flatMap((l) => paths.map((p) => ({ url: absoluteUrl(l.code, p), lastModified: new Date("2026-12-16"), alternates: { languages: alternates(l.code, p).languages } })));
}
