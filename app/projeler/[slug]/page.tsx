import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/layout/container";
import CaseStudy from "@/content/projects/ders-cinari.mdx";
import { dersCinari, getProject, projects } from "@/lib/projects";
import { pageMetadata } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/projeler/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  return pageMetadata({
    path: `/projeler/${slug}`,
    title: project.name,
    description: project.description,
  });
}

export default async function ProjectPage({ params }: PageProps<"/projeler/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  return (
    <Container className="space-y-6 py-12">
      <Link href="/projeler" className="action-link">
        <span aria-hidden="true">←</span> Tüm projeler
      </Link>
      <article className="space-y-8">
        <header className="space-y-3">
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            {project.name}
          </h1>
          {project.status && <p className="text-sm text-muted">{project.status}</p>}
          <p className="text-muted">{project.description}</p>
          <p className="font-mono text-sm text-muted">{project.technologies}</p>
          {project.url && (
            <a href={project.url} className="action-link">
              {project.name} sitesini ziyaret et <span aria-hidden="true">↗</span>
            </a>
          )}
        </header>
        {slug === dersCinari.slug && (
          <div className="prose blog-prose max-w-none">
            <CaseStudy />
          </div>
        )}
        {project.overview && (
          <section className="space-y-3">
            <h2 className="text-xl font-semibold">Proje hakkında</h2>
            <p>{project.overview}</p>
          </section>
        )}
      </article>
    </Container>
  );
}
