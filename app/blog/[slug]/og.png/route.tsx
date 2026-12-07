import { getPost, getPostSlugs } from "@/lib/content";
import { renderOpenGraphImage } from "@/lib/og";
import { site } from "@/lib/site";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return getPostSlugs().map((slug) => ({ slug }));
}

export async function GET(
  _request: Request,
  { params }: RouteContext<"/blog/[slug]/og.png">,
) {
  const { slug } = await params;
  const { meta } = getPost(slug);
  return renderOpenGraphImage(meta.title, `Blog · ${site.name}`);
}
