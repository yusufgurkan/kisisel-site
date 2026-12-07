import Link from "next/link";
import { PostDate } from "@/components/blog/post-date";
import { Container } from "@/components/layout/container";
import { Card } from "@/components/ui/card";
import { getDiscoverablePosts } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  path: "/blog",
  title: "Blog",
  description: "Yazılım geliştirme, web projeleri ve öğrendiklerim üzerine yazılar.",
});

export default function BlogPage() {
  const posts = getDiscoverablePosts();

  return (
    <Container className="space-y-6 py-12">
      <h1 className="text-3xl font-bold tracking-tight">Blog</h1>
      {posts.length === 0 ? (
        <p className="text-muted">Henüz yazı yayımlanmadı.</p>
      ) : (
        <ul className="space-y-4">
          {posts.map(({ slug, meta }) => (
            <li key={slug}>
              <Card className="space-y-2">
                <h2 className="text-xl font-semibold">
                  <Link
                    href={`/blog/${slug}`}
                    className="text-accent underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  >
                    {meta.title}
                  </Link>
                </h2>
                <p className="text-muted">{meta.description}</p>
                <PostDate date={meta.date} />
              </Card>
            </li>
          ))}
        </ul>
      )}
    </Container>
  );
}
