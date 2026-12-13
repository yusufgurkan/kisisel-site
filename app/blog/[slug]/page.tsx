import Link from "next/link";
import { Art, PostList, Info } from "@/components/blog/post-list";
import { getProject } from "@/lib/projects";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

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
  const project = post.source === "sanity" && post.content.project ? getProject(post.content.project) : null;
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
          <div className="reading-progress" />
          <header className="space-y-4">
            <Link href="/blog" className="title-link text-sm">‹ Tüm yazılar</Link>
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
              {meta.title}
            </h1>
            <p className="text-muted">{meta.description}</p>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <span className="text-sm font-semibold">Yusuf Gürkan</span><Info post={post} />
              {meta.previewOnly && <span className="text-sm text-muted">Örnek yazı</span>}
            </div>
          </header>
          {post.source === "sanity" && !post.content.cover && <div className="overflow-hidden rounded-2xl"><Art post={post} /></div>}
          <div className="prose blog-prose max-w-none text-[1.075rem] leading-8">
            {post.source === "sanity" && (
              <>
                {post.content.cover && <PostImage image={post.content.cover} cover />}
                <SanityPostBody body={post.content.body} />
              </>
            )}
            {MdxPost && <MdxPost />}
          </div>
          <footer className="flex flex-wrap justify-between gap-4 border-t border-border pt-6 font-semibold">
            {project && <Link className="title-link" href={`/projeler/${project.slug}`}>{project.name} projesini incele ↗</Link>}
            <a className="title-link" href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(absoluteUrl(path))}`} target="_blank" rel="noopener noreferrer">LinkedIn’de paylaş ↗</a>
          </footer>
        </article>
        <section className="mt-14 space-y-5">
          <h2 className="text-xl font-bold">Diğer yazılar</h2>
          <PostList exclude={slug} limit={2} />
        </section>
      </Container>
    </>
  );
}

export async function generateStaticParams() {
  return (await getPostSlugs()).map((slug) => ({ slug }));
}

export const dynamicParams = false;
