import { ProjectCard } from "@/components/projects/project-card";
import { ProjectTile } from "@/components/projects/project-tile";
import { projectGroups, projects } from "@/lib/projects";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  path: "/projeler",
  title: "Projeler",
  description: "Web uygulamaları, mobil uygulamalar ve okul projeleri: Ders Çınarı, Gürkan Mobilya, Zirve Sanayi ve daha fazlası.",
});

export default function ProjectsPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-10 px-4 py-12 sm:px-8">
      <header className="space-y-3">
        <h1 className="text-4xl font-bold tracking-tight">Projeler</h1>
        <p className="text-muted">Web ve mobil uygulamalar, okul projeleri ve öğrenme sürecimden örnekler.</p>
      </header>

      <section className="space-y-4" aria-labelledby="web-uygulamalari">
        <h2 id="web-uygulamalari" className="text-2xl font-bold tracking-tight">Web uygulamaları</h2>
        <ul className="grid gap-6">
          {projects.map(project => (
            <li key={project.slug}><ProjectCard project={project} /></li>
          ))}
        </ul>
      </section>

      {projectGroups.map(({ title, projects: items }) => (
        <section key={title} className="space-y-4" aria-label={title}>
          <h2 className="text-2xl font-bold tracking-tight">{title}</h2>
          <ul className="grid gap-4 sm:grid-cols-2">
            {items.map(project => (
              <li key={project.name}><ProjectTile project={project} /></li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
