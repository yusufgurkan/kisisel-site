import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PostDate } from "@/components/blog/post-date";
import { PostImage, SanityPostBody } from "@/components/blog/sanity-post-body";
import { Container } from "@/components/layout/container";
import { JsonLd } from "@/components/seo/json-ld";
import { getPost, getPostSlugs } from "@/lib/content";
import { absoluteUrl, openGraphImagePath, pageMetadata, person } from "@/lib/seo";

export async function generateMetadata({
  params,
}: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();
  const { meta } = post;

  return pageMetadata({
    path: `/blog/${slug}`,
    title: meta.title,
    description: meta.description,
    publishedTime: meta.date.toISOString(),
    noIndex: meta.noIndex || meta.previewOnly,
  });
}

export default async function Page({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();
  const { meta } = post;
  const MdxPost = post.source === "mdx"
    ? (await import(`@/content/blog/${slug}.mdx`)).default
    : null;
  const path = `/blog/${slug}`;

  return (
    <>
      {!meta.previewOnly && (
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            mainEntityOfPage: absoluteUrl(path),
            headline: meta.title,
            description: meta.description,
            image: absoluteUrl(openGraphImagePath(path)),
            author: person,
            datePublished: meta.date.toISOString(),
            inLanguage: "tr",
          }}
        />
      )}
      <Container className="py-12">
        <article className="space-y-8">
          <header className="space-y-3 border-b border-border pb-6">
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
              {meta.title}
            </h1>
            <p className="text-muted">{meta.description}</p>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <PostDate date={meta.date} />
              {meta.previewOnly && <span className="text-sm text-muted">Örnek yazı</span>}
            </div>
          </header>
          <div className="prose blog-prose max-w-none">
            {post.source === "sanity" && (
              <>
                {post.content.cover && <PostImage image={post.content.cover} cover />}
                <SanityPostBody body={post.content.body} />
              </>
            )}
            {MdxPost && <MdxPost />}
          </div>
        </article>
      </Container>
    </>
  );
}

export async function generateStaticParams() {
  return (await getPostSlugs()).map((slug) => ({ slug }));
}

export const dynamicParams = false;
