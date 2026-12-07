import type { Metadata } from "next";
import { PostDate } from "@/components/blog/post-date";
import { Container } from "@/components/layout/container";
import { JsonLd } from "@/components/seo/json-ld";
import { getPost, getPostSlugs } from "@/lib/content";
import { absoluteUrl, openGraphImagePath, pageMetadata, person } from "@/lib/seo";

export async function generateMetadata({
  params,
}: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const { meta } = getPost(slug);

  return pageMetadata({
    path: `/blog/${slug}`,
    title: meta.title,
    description: meta.description,
    publishedTime: meta.date.toISOString(),
    noIndex: meta.noIndex,
  });
}

export default async function Page({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const { meta } = getPost(slug);
  const { default: Post } = await import(`@/content/blog/${slug}.mdx`);
  const path = `/blog/${slug}`;

  return (
    <>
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
      <Container className="py-12">
        <article className="space-y-8">
          <header className="space-y-3 border-b border-border pb-6">
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
              {meta.title}
            </h1>
            <p className="text-muted">{meta.description}</p>
            <PostDate date={meta.date} />
          </header>
          <div className="prose blog-prose max-w-none">
            <Post />
          </div>
        </article>
      </Container>
    </>
  );
}

export function generateStaticParams() {
  return getPostSlugs().map((slug) => ({ slug }));
}

export const dynamicParams = false;
