import Link from "next/link";
import { Container } from "@/components/layout/container";
import { ProjectCard } from "@/components/projects/project-card";
import { projects } from "@/lib/projects";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  path: "/projeler",
  title: "Projeler",
  description: "Ders Çınarı, Gürkan Mobilya ve Zırve Sanayi web projeleri.",
});

export default function ProjectsPage() {
  return (
    <Container className="space-y-6 py-12">
      <h1 className="text-3xl font-bold tracking-tight">Projeler</h1>
      <ul className="space-y-4">
        {projects.map(({ slug, name, description, technologies, url, image, status, tone }, index) => (
          <li key={slug}>
            <ProjectCard image={image} tone={tone} prioritizeImage={index === 0}>
              <div className="space-y-3">
                <div>
                  <h2 className="text-xl font-semibold">
                    <Link href={`/projeler/${slug}`} className="title-link">
                      {name} <span aria-hidden="true">→</span>
                    </Link>
                  </h2>
                  {status && <p className="text-sm text-muted">{status}</p>}
                </div>
                <p className="text-muted">{description}</p>
                <p className="font-mono text-sm text-muted">{technologies}</p>
                {url && (
                  <a href={url} className="action-link">
                    <span><span className="sr-only">{name} </span>Siteyi ziyaret et</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                )}
              </div>
            </ProjectCard>
          </li>
        ))}
      </ul>
    </Container>
  );
}
