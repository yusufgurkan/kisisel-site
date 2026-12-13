import matter from "gray-matter";
import { cache } from "react";
import { z } from "zod";
import fs from "node:fs";
import path from "node:path";
import { getSanityContent, type SanityPost } from "./sanity";

const BLOG_DIR = path.join(process.cwd(), "content", "blog");
const SLUG_PATTERN = /^[a-z0-9-]+$/;
const showExamples = process.env.NODE_ENV === "development";

const ContentSchema = z.object({
  title: z.string().min(3, "Başlık en az 3 karakter olmalı"),
  description: z
    .string()
    .min(20, "SEO özeti en az 20 karakter olmalı")
    .max(160, "SEO özeti en fazla 160 karakter olmalı"),
  date: z.coerce.date(),
  noIndex: z.boolean().default(false),
  previewOnly: z.boolean().default(false),
});

type ContentMeta = z.infer<typeof ContentSchema>;

export type Post = {
  slug: string;
  meta: ContentMeta;
} & ({ source: "mdx" } | { source: "sanity"; content: SanityPost });

const getAllPosts = cache(async () => {
  const { posts: cmsPosts } = await getSanityContent();
  const posts = new Map<string, Post>();

  for (const content of cmsPosts) {
    const { slug } = content;
    if (posts.has(slug)) {
      throw new Error(`Sanity'de aynı blog adresini kullanan yazılar var: "${slug}".`);
    }
    posts.set(slug, { slug, source: "sanity", meta: ContentSchema.parse(content), content });
  }

  const files = fs
    .readdirSync(BLOG_DIR)
    .filter((file) => file.endsWith(".mdx"))
    .map((file) => file.replace(/\.mdx$/, ""));

  for (const slug of files) {
    if (!SLUG_PATTERN.test(slug)) {
      throw new Error(`Geçersiz slug: "${slug}". Sadece a-z, 0-9 ve - kullan.`);
    }
    if (!posts.has(slug)) posts.set(slug, readMdxPost(slug));
  }

  return [...posts.values()]
    .filter(({ meta }) => showExamples || !meta.previewOnly)
    .sort((a, b) => b.meta.date.getTime() - a.meta.date.getTime() ||
      (b.source === "sanity" ? b.content.createdAt : "").localeCompare(a.source === "sanity" ? a.content.createdAt : "") ||
      b.slug.localeCompare(a.slug));
});

function readMdxPost(slug: string): Post {
  const raw = fs.readFileSync(path.join(BLOG_DIR, `${slug}.mdx`), "utf8");
  try {
    return { slug, source: "mdx", meta: ContentSchema.parse(matter(raw).data) };
  } catch (error) {
    throw new Error(`"${slug}.mdx" geçersiz: ${error}`);
  }
}

export async function getPost(slug: string) {
  return (await getAllPosts()).find((post) => post.slug === slug);
}

export async function getDiscoverablePosts() {
  return (await getAllPosts()).filter(({ meta }) => !meta.previewOnly && !meta.noIndex);
}

export async function getListedPosts() {
  return (await getAllPosts()).filter(({ meta }) => meta.previewOnly || !meta.noIndex);
}

export async function getPostSlugs() {
  return (await getAllPosts()).map(({ slug }) => slug);
}
