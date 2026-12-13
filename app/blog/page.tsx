import { PostList } from "@/components/blog/post-list";
import { pageMetadata } from "@/lib/seo";
export const metadata = pageMetadata({
  path: "/blog",
  title: "Blog",
  description: "Yazılım geliştirme, web projeleri ve öğrendiklerim üzerine yazılar.",
});

export default async function BlogPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 py-12 sm:px-8">
      <header className="space-y-3">
        <h1 className="text-4xl font-bold tracking-tight">Blog</h1>
        <p className="text-muted">Geliştirdiğim ürünler, aldığım kararlar ve yolda öğrendiklerim.</p>
      </header>
      <PostList featured />
    </div>
  );
}
