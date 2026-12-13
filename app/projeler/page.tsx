import { ProjectCard } from "@/components/projects/project-card";
import { projects } from "@/lib/projects";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  path: "/projeler",
  title: "Projeler",
  description: "Ders Çınarı, Gürkan Mobilya ve Zirve Sanayi web projeleri.",
});

export default function ProjectsPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 py-12 sm:px-8">
      <header className="space-y-3">
        <h1 className="text-4xl font-bold tracking-tight">Projeler</h1>
        <p className="text-muted">Öğrenciler ve küçük işletmeler için geliştirdiğim web uygulamaları.</p>
      </header>
      <ul className="grid gap-6">
        {projects.map(project => (
          <li key={project.slug}><ProjectCard project={project} /></li>
        ))}
      </ul>
    </div>
  );
}
