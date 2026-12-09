import { getPost, getPostSlugs } from "@/lib/content";
import { renderOpenGraphImage } from "@/lib/og";
import { site } from "@/lib/site";

export const dynamic = "force-static";
export const dynamicParams = false;

export async function generateStaticParams() {
  return (await getPostSlugs()).map((slug) => ({ slug }));
}

export async function GET(
  _request: Request,
  { params }: RouteContext<"/blog/[slug]/og.png">,
) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) return new Response(null, { status: 404 });
  return renderOpenGraphImage(post.meta.title, `Blog · ${site.name}`);
}
