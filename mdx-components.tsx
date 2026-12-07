import type { MDXComponents } from "mdx/types";
import { Callout } from "@/components/mdx/callout";
import { Figure } from "@/components/mdx/figure";

const components: MDXComponents = { Callout, Figure };

export function useMDXComponents(): MDXComponents {
  return components;
}
