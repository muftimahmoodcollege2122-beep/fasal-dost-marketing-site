import type { MDXComponents } from "mdx/types";
import { slugify } from "@/lib/resources";

const text = (c: React.ReactNode): string => (typeof c === "string" ? c : Array.isArray(c) ? c.map(text).join("") : "");

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return { h2: ({ children }) => <h2 id={slugify(text(children))}>{children}</h2>, ...components };
}
