import type { MetadataRoute } from "next";
import { getDiscoverablePosts } from "@/lib/content";
import { projects } from "@/lib/projects";
import { absoluteUrl } from "@/lib/seo";
import { site } from "@/lib/site";

export const dynamic = "force-static";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getDiscoverablePosts();
  const paths = [
    "/",
    ...site.nav.map(({ href }) => href),
    ...projects.map(({ slug }) => `/projeler/${slug}`),
    ...posts.map(({ slug }) => `/blog/${slug}`),
  ];

  return paths.map((path) => ({ url: absoluteUrl(path) }));
}
