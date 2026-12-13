import { cache } from "react";
import { z } from "zod";

const ImageSchema = z.object({
  _type: z.literal("image"),
  _key: z.string().optional(),
  alt: z.string().trim().min(1),
  caption: z.string().nullish(),
  src: z.url({ protocol: /^https$/, hostname: /^cdn\.sanity\.io$/ }),
  width: z.number().int().positive(),
  height: z.number().int().positive(),
});

const BodyBlockSchema = z.discriminatedUnion("_type", [
  z.object({ _type: z.literal("block"), _key: z.string() }).loose(),
  ImageSchema,
  z.object({
    _type: z.literal("callout"),
    _key: z.string(),
    title: z.string().nullish(),
    text: z.string().trim().min(1),
  }),
  z.object({
    _type: z.literal("codeBlock"),
    _key: z.string(),
    language: z.enum(["text", "typescript", "javascript", "bash", "json", "sql", "html", "css", "python"]),
    code: z.string().min(1),
  }),
]);

const SanityResultSchema = z.object({
  result: z.object({
    linkedinPosts: z.array(z.object({
      title: z.string(), href: z.url({ protocol: /^https$/, hostname: /(^|\.)linkedin\.com$/ }), date: z.iso.date(),
    })).nullish(),
    introduction: z.string().trim().min(1).nullable(),
    posts: z.array(z.object({
      createdAt: z.string(),
      slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
      title: z.string().trim(),
      description: z.string().trim(),
      date: z.iso.date(),
      category: z.string().nullish(),
      project: z.string().nullish(),
      cover: ImageSchema.nullable(),
      body: z.array(BodyBlockSchema).min(1),
    })),
  }),
});

export type SanityPost = z.infer<typeof SanityResultSchema>["result"]["posts"][number];

const imageFields = `
  _type, _key, alt, caption,
  "src": asset->url,
  "width": asset->metadata.dimensions.width,
  "height": asset->metadata.dimensions.height
`;

const query = `{
  "linkedinPosts": *[_type == "homePage" && _id == "homePage"][0].linkedinPosts,
  "introduction": *[_type == "homePage" && _id == "homePage"][0].introduction,
  "posts": *[_type == "post"] {
    "createdAt": _createdAt, "slug": slug.current, title, description, date, category, project,
    "cover": cover { ${imageFields} },
    body[] { ..., _type == "image" => { ${imageFields} } }
  }
}`;

export const getSanityContent = cache(async () => {
  const projectId = process.env.SANITY_PROJECT_ID;
  if (!projectId) return { linkedinPosts: null, introduction: null, posts: [] };

  const dataset = process.env.SANITY_DATASET ?? "production";
  if (!/^[a-z0-9]+$/.test(projectId) || !/^[a-z0-9_-]+$/.test(dataset)) {
    throw new Error("Sanity proje kimliğini ve dataset adını kontrol edin.");
  }

  const endpoint = new URL(`https://${projectId}.api.sanity.io/v2025-02-19/data/query/${dataset}`);
  endpoint.searchParams.set("query", query);
  endpoint.searchParams.set("perspective", "published");

  const token = process.env.SANITY_READ_TOKEN;
  const response = await fetch(endpoint, {
    headers: token ? { Authorization: `Bearer ${token}` } : undefined,
    signal: AbortSignal.timeout(10_000),
  });
  if (!response.ok) {
    throw new Error(`Sanity içeriği alınamadı (HTTP ${response.status}).`);
  }

  return SanityResultSchema.parse(await response.json()).result;
});
