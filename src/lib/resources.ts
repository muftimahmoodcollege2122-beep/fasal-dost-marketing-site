export interface ResourceMeta { slug: string; title: string; description: string; date: string; readingMinutes: number }

// Add a new article: create content/resources/<slug>.mdx and register it here.
export const RESOURCES: ResourceMeta[] = [
  { slug: "taking-a-useful-plant-photo", title: "How to take a useful plant photo", description: "Simple, practical tips for photographing a leaf or plant so an image-based tool has the best chance of helping.", date: "2026-12-16", readingMinutes: 3 },
  { slug: "what-ai-can-and-cannot-tell-you", title: "What AI can and cannot tell you about a sick plant", description: "An honest look at the limits of image-based plant disease identification and when to ask a local expert.", date: "2026-12-16", readingMinutes: 4 },
];

export const loaders: Record<string, () => Promise<{ default: React.ComponentType }>> = {
  "taking-a-useful-plant-photo": () => import("@/content/resources/taking-a-useful-plant-photo.mdx"),
  "what-ai-can-and-cannot-tell-you": () => import("@/content/resources/what-ai-can-and-cannot-tell-you.mdx"),
};
