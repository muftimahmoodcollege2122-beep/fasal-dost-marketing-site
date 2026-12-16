import type { MetadataRoute } from "next";
import { PUBLISHED_LOCALES } from "@/lib/locales";
import { RESOURCES } from "@/lib/resources";
import { ROUTES } from "@/lib/site";
import { absoluteUrl, alternates } from "@/lib/url";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [...ROUTES.filter((r) => r.indexable).map((r) => r.path), ...RESOURCES.filter((r) => r.status === "reviewed").map((r) => `/resources/${r.slug}`)];
  return PUBLISHED_LOCALES.flatMap((l) => paths.map((p) => ({ url: absoluteUrl(l.code, p), alternates: { languages: alternates(l.code, p).languages } })));
}
