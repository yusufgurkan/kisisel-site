export default async function Page({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const { default: Post } = await import(`@/content/blog/${slug}.mdx`);

  return (
    <article>
      <Post />
    </article>
  );
}

export function generateStaticParams() {
  return [{ slug: "merhaba-dunya" }];
}

export const dynamicParams = false;
