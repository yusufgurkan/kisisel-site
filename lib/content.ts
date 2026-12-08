import matter from "gray-matter";
import { z } from "zod";
import fs from "node:fs";
import path from "node:path";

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

export type ContentMeta = z.infer<typeof ContentSchema>;

export type Post = {
  slug: string;
  meta: ContentMeta;
  body: string;
};

function parseContent(fileContent: string) {
  const { data, content } = matter(fileContent);
  const meta = ContentSchema.parse(data);

  return { meta, body: content };
}

function getAllPosts() {
  return fs
    .readdirSync(BLOG_DIR)
    .filter((file) => file.endsWith(".mdx"))
    .map((file) => file.replace(/\.mdx$/, ""))
    .map((slug) => {
      if (!SLUG_PATTERN.test(slug)) {
        throw new Error(`Geçersiz slug: "${slug}". Sadece a-z, 0-9 ve - kullan.`);
      }
      return getPost(slug);
    })
    .sort((a, b) => b.meta.date.getTime() - a.meta.date.getTime());
}

export function getPost(slug: string): Post {
  const filePath = path.join(BLOG_DIR, `${slug}.mdx`);
  const raw = fs.readFileSync(filePath, "utf8");

  try {
    const { meta, body } = parseContent(raw);
    return { slug, meta, body };
  } catch (error) {
    throw new Error(`"${slug}.mdx" geçersiz: ${error}`);
  }
}

export function getDiscoverablePosts(): Post[] {
  return getAllPosts().filter(({ meta }) => !meta.previewOnly && !meta.noIndex);
}

export function getListedPosts(): Post[] {
  return getAllPosts().filter(({ meta }) => meta.previewOnly ? showExamples : !meta.noIndex);
}

export function getPostSlugs() {
  return getAllPosts()
    .filter(({ meta }) => showExamples || !meta.previewOnly)
    .map(({ slug }) => slug);
}
