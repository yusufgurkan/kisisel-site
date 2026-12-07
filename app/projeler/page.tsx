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
        {projects.map(({ name, description, technologies, url, image, detailsPath, status }, index) => (
          <li key={name}>
            <ProjectCard image={image} prioritizeImage={index === 0}>
              <div className="space-y-3">
                <div>
                  <h2 className="text-xl font-semibold">
                    {detailsPath ? (
                      <Link
                        href={detailsPath}
                        className="text-accent underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                      >
                        {name}
                      </Link>
                    ) : (
                      name
                    )}
                  </h2>
                  {status && <p className="text-sm text-muted">{status}</p>}
                </div>
                <p className="text-muted">{description}</p>
                <p className="font-mono text-sm text-muted">{technologies}</p>
                <p>
                  <a
                    href={url}
                    className="text-sm text-accent underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  >
                    <span className="sr-only">{name} — </span>
                    Siteyi ziyaret et
                  </a>
                </p>
              </div>
            </ProjectCard>
          </li>
        ))}
      </ul>
    </Container>
  );
}
