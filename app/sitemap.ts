import type { MetadataRoute } from "next";
import { getDiscoverablePosts } from "@/lib/content";
import { projects } from "@/lib/projects";
import { absoluteUrl } from "@/lib/seo";
import { site } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    ...site.nav.map(({ href }) => href),
    ...projects.flatMap(({ detailsPath }) => (detailsPath ? [detailsPath] : [])),
    ...getDiscoverablePosts().map(({ slug }) => `/blog/${slug}`),
  ];

  return paths.map((path) => ({ url: absoluteUrl(path) }));
}
