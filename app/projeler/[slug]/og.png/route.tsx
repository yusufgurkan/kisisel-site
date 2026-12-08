import { notFound } from "next/navigation";
import { renderOpenGraphImage } from "@/lib/og";
import { getProject, projects } from "@/lib/projects";
import { site } from "@/lib/site";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function GET(
  _request: Request,
  { params }: RouteContext<"/projeler/[slug]/og.png">,
) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  return renderOpenGraphImage(project.name, `Projeler · ${site.name}`);
}
