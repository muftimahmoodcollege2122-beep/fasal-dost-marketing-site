import type { ComponentType } from "react";

export interface ResourceMeta {
  slug: string;
  title: string;
  description: string;
  tag: string;
  minutes: number;
  /** "reviewed" may be indexed; "draft" requires subject-matter review first. */
  status: "reviewed" | "draft";
  sections: string[];
}

export const RESOURCES: ResourceMeta[] = [
  { slug: "clear-plant-photo", title: "A clearer plant photo starts with a few simple checks", description: "Practical image-taking guidance for a more useful visual assessment.", tag: "Guide", minutes: 4, status: "reviewed", sections: ["Before you take the photo", "Keep the important detail in focus", "Show enough context", "Remember the limits"] },
  { slug: "record-plant-symptoms", title: "How to observe and record plant symptoms", description: "A simple way to note what changed, where it appears and when it began.", tag: "Field notes", minutes: 3, status: "draft", sections: ["Start with what you can observe", "Keep the original evidence", "Interpret results carefully"] },
  { slug: "understand-ai-results", title: "How to read an AI-generated plant assessment", description: "Understand possible matches, uncertainty and when to seek expert advice.", tag: "Explainer", minutes: 3, status: "draft", sections: ["What an assessment is", "Reading uncertainty", "When to ask an expert"] },
];

export const loaders: Record<string, () => Promise<{ default: ComponentType }>> = {
  "clear-plant-photo": () => import("@/content/resources/clear-plant-photo.mdx"),
  "record-plant-symptoms": () => import("@/content/resources/record-plant-symptoms.mdx"),
  "understand-ai-results": () => import("@/content/resources/understand-ai-results.mdx"),
};

export const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
